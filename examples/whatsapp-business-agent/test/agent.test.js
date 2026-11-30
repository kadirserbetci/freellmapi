import { test } from 'node:test';
import assert from 'node:assert/strict';
import { WhatsAppAgent } from '../src/agent.js';
import { ConversationStore } from '../src/store.js';
import { fakeLlm, fakeWhatsApp, inbound, silentLogger, testConfig } from './helpers.js';

function setup({ replies = 'Merhaba! 08:00-22:00 arası açığız.', now } = {}) {
  let clock = now ?? 1_000_000;
  const config = testConfig();
  const store = new ConversationStore({ historyTurns: 2, ttlMs: 3600_000, now: () => clock });
  const wa = fakeWhatsApp();
  const llm = fakeLlm(replies);
  const agent = new WhatsAppAgent({ config, store, llm, whatsapp: wa, logger: silentLogger, now: () => clock });
  return { agent, store, wa, llm, config, tick: (ms) => { clock += ms; } };
}

test('answers with the model reply and keeps history', async () => {
  const { agent, wa, llm, store } = setup({ replies: ['Açığız!', 'Rica ederim.'] });
  assert.equal((await agent.handle(inbound('Saat kaçta açıksınız?'))).action, 'replied');
  await agent.handle(inbound('Teşekkürler'));

  assert.deepEqual(wa.sent.map((s) => s.text), ['Açığız!', 'Rica ederim.']);
  assert.equal(wa.typing.length, 2);
  const [system, ...rest] = llm.calls[1];
  assert.equal(system.role, 'system');
  assert.match(system.content, /Acme Kafe/);
  assert.match(system.content, /Hours: 08:00-22:00/);
  assert.match(system.content, /"Ayşe"/);
  assert.deepEqual(rest.map((m) => m.content), ['Saat kaçta açıksınız?', 'Açığız!', 'Teşekkürler']);
  assert.equal(store.get('905551112233').history.length, 4);
});

test('history window is trimmed and never starts on an assistant turn', async () => {
  const { agent, store } = setup({ replies: 'ok' });
  for (const t of ['a', 'b', 'c']) await agent.handle(inbound(t));
  const h = store.get('905551112233').history;
  assert.deepEqual(h.map((m) => m.content), ['b', 'ok', 'c', 'ok']);
});

test('ignores webhook retries of the same message id', async () => {
  const { agent, wa } = setup();
  const msg = inbound('Merhaba');
  await agent.handle(msg);
  assert.equal((await agent.handle(msg)).action, 'duplicate');
  assert.equal(wa.sent.length, 1);
});

test('customer asking for a person triggers handoff, notifies operator, then the bot stays quiet', async () => {
  const { agent, wa, llm, tick } = setup();
  const res = await agent.handle(inbound('Müşteri temsilcisi ile görüşmek istiyorum'));
  assert.equal(res.action, 'handoff');
  assert.equal(llm.calls.length, 0);
  assert.equal(wa.sent[0].to, '905551112233');
  assert.match(wa.sent[0].text, /ekibimizden/);
  assert.equal(wa.sent[1].to, '905550000000');
  assert.match(wa.sent[1].text, /Handoff \(customer asked for a person\)/);
  assert.match(wa.sent[1].text, /\/bot 905551112233/);

  assert.equal((await agent.handle(inbound('Orada mısınız?'))).action, 'ignored_handoff');
  assert.equal(wa.sent.length, 2);

  tick(241 * 60_000); // HANDOFF_MINUTES default is 240
  assert.equal((await agent.handle(inbound('Merhaba?'))).action, 'replied');
});

test('model can escalate with the handoff marker', async () => {
  const { agent, wa } = setup({ replies: '[[HANDOFF]] Bir arkadaşımız size dönecek.' });
  const res = await agent.handle(inbound('Param iade edilsin, siparişim hiç gelmedi!'));
  assert.equal(res.action, 'handoff');
  assert.equal(wa.sent[0].text, 'Bir arkadaşımız size dönecek.');
  assert.match(wa.sent[1].text, /model escalated/);
});

test('operator commands resume, pause and list handoffs', async () => {
  const { agent, wa, store } = setup();
  await agent.handle(inbound('I want to talk to a human', '447700900000'));
  assert.ok(store.get('447700900000').handoffUntil > 0);

  await agent.handle(inbound('/handoffs', '905550000000'));
  assert.match(wa.sent.at(-1).text, /\+447700900000 \(Ayşe\): 240 min left/);

  assert.equal((await agent.handle(inbound('/bot +44 7700 900000', '905550000000'))).action, 'operator_resume');
  assert.equal(store.get('447700900000').handoffUntil, 0);
  assert.equal((await agent.handle(inbound('hello again', '447700900000'))).action, 'replied');

  assert.equal((await agent.handle(inbound('/human 447700900000', '905550000000'))).action, 'operator_pause');
  assert.equal((await agent.handle(inbound('hi', '447700900000'))).action, 'ignored_handoff');

  assert.equal((await agent.handle(inbound('/what', '905550000000'))).action, 'operator_help');
});

test('operator plain messages are treated like any customer', async () => {
  const { agent } = setup();
  assert.equal((await agent.handle(inbound('Menüde ne var?', '905550000000'))).action, 'replied');
});

test('STOP opts out and START opts back in', async () => {
  const { agent, wa, llm } = setup();
  assert.equal((await agent.handle(inbound('DUR'))).action, 'opted_out');
  assert.equal((await agent.handle(inbound('Merhaba'))).action, 'ignored_opted_out');
  assert.equal((await agent.handle(inbound('Başla'))).action, 'opted_in');
  assert.equal((await agent.handle(inbound('Merhaba'))).action, 'replied');
  assert.equal(llm.calls.length, 1);
  assert.match(wa.sent[0].text, /BAŞLA/);
});

test('/reset clears the conversation', async () => {
  const { agent, store } = setup();
  await agent.handle(inbound('Merhaba'));
  await agent.handle(inbound('/reset'));
  assert.equal(store.get('905551112233').history.length, 0);
});

test('rate limiting warns once per window then stays quiet', async () => {
  const { agent, wa, tick } = setup({ replies: 'ok' });
  for (let i = 0; i < 3; i += 1) await agent.handle(inbound(`m${i}`));
  assert.equal((await agent.handle(inbound('m3'))).action, 'rate_limited');
  assert.equal((await agent.handle(inbound('m4'))).action, 'rate_limited');
  assert.equal(wa.sent.filter((s) => /a lot of messages/.test(s.text)).length, 1);
  tick(61_000);
  assert.equal((await agent.handle(inbound('m5'))).action, 'replied');
});

test('LLM failure sends a polite fallback and does not poison history', async () => {
  const { agent, wa, store } = setup({ replies: [new Error('all providers busy')] });
  assert.equal((await agent.handle(inbound('Merhaba, menü?'))).action, 'llm_error');
  assert.match(wa.sent[0].text, /Üzgünüm/);
  assert.equal(store.get('905551112233').history.length, 0);
});

test('cold conversations are forgotten after the TTL', async () => {
  const { agent, store, tick } = setup();
  await agent.handle(inbound('Merhaba'));
  tick(3600_001);
  assert.equal(store.get('905551112233').history.length, 0);
  await agent.handle(inbound('Yine ben'));
  assert.equal(store.get('905551112233').history.length, 2);
});

test('enqueue processes one customer\'s messages in order', async () => {
  const order = [];
  const { agent } = setup();
  agent.llm = {
    async complete(messages) {
      const last = messages.at(-1).content;
      await new Promise((r) => setTimeout(r, last === 'first' ? 30 : 1));
      order.push(last);
      return { text: `re:${last}` };
    },
  };
  await Promise.all([agent.enqueue(inbound('first')), agent.enqueue(inbound('second'))]);
  assert.deepEqual(order, ['first', 'second']);
  assert.equal(agent.queues.size, 0);
});
