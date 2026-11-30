import { HANDOFF_MARKER, buildSystemPrompt, cannedReply, classifyKeyword, wantsHuman } from './prompt.js';

/**
 * The conversation brain: takes one inbound WhatsApp message and decides
 * whether and how to answer. Transport (HTTP, signatures) lives in server.js.
 */
export class WhatsAppAgent {
  constructor({ config, store, llm, whatsapp, logger = console, now = () => Date.now() }) {
    this.config = config;
    this.store = store;
    this.llm = llm;
    this.wa = whatsapp;
    this.log = logger;
    this.now = now;
    this.queues = new Map(); // waId -> promise, keeps each customer's messages in order
  }

  /** Queue a message so one customer's messages are handled strictly in order. */
  enqueue(msg) {
    const prev = this.queues.get(msg.from) ?? Promise.resolve();
    const next = prev
      .then(() => this.handle(msg))
      .catch((err) => this.log.error(`[agent] ${msg.from}: ${err.stack || err.message}`))
      .finally(() => {
        if (this.queues.get(msg.from) === next) this.queues.delete(msg.from);
      });
    this.queues.set(msg.from, next);
    return next;
  }

  async handle(msg) {
    const { agent: cfg } = this.config;
    if (!this.store.markSeen(msg.id)) return { action: 'duplicate' };

    if (cfg.operatorNumber && msg.from === cfg.operatorNumber && msg.text.startsWith('/')) {
      return this.#operatorCommand(msg);
    }

    const user = this.store.get(msg.from);
    if (msg.name) user.name = msg.name;

    const keyword = classifyKeyword(msg.text);
    if (keyword === 'stop') {
      user.optedOut = true;
      await this.wa.sendText(msg.from, cannedReply('stop', msg.text));
      return { action: 'opted_out' };
    }
    if (keyword === 'start') {
      user.optedOut = false;
      user.handoffUntil = 0;
      await this.wa.sendText(msg.from, cannedReply('start', msg.text));
      return { action: 'opted_in' };
    }
    if (user.optedOut) return { action: 'ignored_opted_out' };

    if (user.handoffUntil > this.now()) {
      // A human owns this chat; keep the transcript so the bot has context later.
      this.store.append(msg.from, 'user', msg.text);
      return { action: 'ignored_handoff' };
    }

    if (keyword === 'reset') {
      this.store.reset(msg.from);
      await this.wa.sendText(msg.from, cannedReply('reset', msg.text));
      return { action: 'reset' };
    }

    if (!this.store.allow(msg.from, cfg.rateLimitPerMinute)) {
      // Tell them once per window, then stay quiet.
      if (!user.warnedAt || this.now() - user.warnedAt > 60_000) {
        user.warnedAt = this.now();
        await this.wa.sendText(msg.from, cannedReply('slowDown', msg.text));
      }
      return { action: 'rate_limited' };
    }

    this.wa.markReadAndTyping(msg.id).catch((err) => this.log.warn(`[agent] typing: ${err.message}`));

    if (wantsHuman(msg.text)) {
      this.store.append(msg.from, 'user', msg.text);
      return this.#handoff(msg, user, cannedReply('handoff', msg.text), 'customer asked for a person');
    }

    const messages = [
      {
        role: 'system',
        content: buildSystemPrompt({
          businessName: cfg.businessName,
          knowledge: cfg.knowledge,
          language: cfg.language,
          customerName: user.name,
        }),
      },
      ...user.history,
      { role: 'user', content: msg.text },
    ];

    let reply;
    try {
      reply = (await this.llm.complete(messages)).text;
    } catch (err) {
      this.log.error(`[agent] LLM failed for ${msg.from}: ${err.message}`);
      await this.wa.sendText(msg.from, cannedReply('error', msg.text));
      return { action: 'llm_error' };
    }

    this.store.append(msg.from, 'user', msg.text);

    if (reply.includes(HANDOFF_MARKER)) {
      const text = reply.replaceAll(HANDOFF_MARKER, '').trim() || cannedReply('handoff', msg.text);
      return this.#handoff(msg, user, text, 'model escalated');
    }

    this.store.append(msg.from, 'assistant', reply);
    await this.wa.sendText(msg.from, reply);
    return { action: 'replied', reply };
  }

  async #handoff(msg, user, text, reason) {
    const { agent: cfg } = this.config;
    user.handoffUntil = this.now() + cfg.handoffMs;
    this.store.append(msg.from, 'assistant', text);
    await this.wa.sendText(msg.from, text);

    if (cfg.operatorNumber) {
      const transcript = user.history
        .slice(-6)
        .map((m) => `${m.role === 'user' ? '👤' : '🤖'} ${m.content}`)
        .join('\n');
      const note = [
        `🔔 Handoff (${reason})`,
        `Customer: ${user.name ? `${user.name} ` : ''}+${msg.from}`,
        `https://wa.me/${msg.from}`,
        '',
        transcript,
        '',
        `Bot is paused for this customer for ${Math.round(cfg.handoffMs / 60_000)} min.`,
        `Send "/bot ${msg.from}" to hand it back early.`,
      ].join('\n');
      await this.wa.sendText(cfg.operatorNumber, note).catch((err) => {
        // Outside the operator's 24h window a free-form message is rejected;
        // see README for using a template instead.
        this.log.warn(`[agent] could not notify operator: ${err.message}`);
      });
    }
    this.log.info(`[agent] handoff ${msg.from}: ${reason}`);
    return { action: 'handoff', reply: text };
  }

  async #operatorCommand(msg) {
    const [cmd, ...rest] = msg.text.trim().split(/\s+/);
    const target = rest.join('').replace(/\D/g, '');
    const reply = (text) => this.wa.sendText(msg.from, text);

    switch (cmd.toLowerCase()) {
      case '/bot': {
        if (!target) return reply('Usage: /bot <number>').then(() => ({ action: 'operator_usage' }));
        this.store.get(target).handoffUntil = 0;
        await reply(`✅ Bot resumed for +${target}.`);
        return { action: 'operator_resume', target };
      }
      case '/human': {
        if (!target) return reply('Usage: /human <number>').then(() => ({ action: 'operator_usage' }));
        this.store.get(target).handoffUntil = this.now() + this.config.agent.handoffMs;
        await reply(`⏸️ Bot paused for +${target}.`);
        return { action: 'operator_pause', target };
      }
      case '/handoffs': {
        const now = this.now();
        const open = [...this.store.users.values()].filter((u) => u.handoffUntil > now);
        await reply(open.length
          ? open.map((u) => `+${u.waId}${u.name ? ` (${u.name})` : ''}: ${Math.ceil((u.handoffUntil - now) / 60_000)} min left`).join('\n')
          : 'No open handoffs.');
        return { action: 'operator_list' };
      }
      default:
        await reply('Commands: /bot <number>, /human <number>, /handoffs');
        return { action: 'operator_help' };
    }
  }
}
