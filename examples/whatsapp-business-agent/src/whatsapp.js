import { createHmac, timingSafeEqual } from 'node:crypto';

/** WhatsApp caps a text body at 4096 characters. */
export const MAX_TEXT_LENGTH = 4096;

/**
 * Verify Meta's X-Hub-Signature-256 header against the raw request body.
 * Must run on the exact bytes received, before JSON parsing.
 */
export function verifySignature(rawBody, header, appSecret) {
  if (!appSecret || typeof header !== 'string' || !header.startsWith('sha256=')) return false;
  const expected = createHmac('sha256', appSecret).update(rawBody).digest();
  let given;
  try {
    given = Buffer.from(header.slice('sha256='.length), 'hex');
  } catch {
    return false;
  }
  return given.length === expected.length && timingSafeEqual(given, expected);
}

/** Answer Meta's GET verification handshake. Returns the challenge or null. */
export function handleVerification(query, verifyToken) {
  if (
    query.get('hub.mode') === 'subscribe'
    && verifyToken
    && query.get('hub.verify_token') === verifyToken
  ) {
    return query.get('hub.challenge') ?? '';
  }
  return null;
}

function describeNonText(msg) {
  switch (msg.type) {
    case 'interactive': {
      const i = msg.interactive || {};
      const reply = i.button_reply || i.list_reply;
      return reply ? reply.title || reply.id : null;
    }
    case 'button':
      return msg.button?.text || msg.button?.payload || null;
    case 'location': {
      const l = msg.location || {};
      const label = [l.name, l.address].filter(Boolean).join(', ');
      return `[Customer shared a location${label ? `: ${label}` : ''} (${l.latitude}, ${l.longitude})]`;
    }
    case 'image':
    case 'video':
    case 'document':
    case 'audio':
    case 'sticker': {
      const caption = msg[msg.type]?.caption;
      return `[Customer sent a ${msg.type}${caption ? ` with caption: ${caption}` : ''}]`;
    }
    case 'contacts':
      return '[Customer shared a contact card]';
    case 'reaction':
      return null; // reactions don't need an answer
    default:
      return `[Customer sent an unsupported message type: ${msg.type}]`;
  }
}

/**
 * Flatten a webhook payload into the inbound customer messages it carries.
 * Status updates (sent/delivered/read) are ignored.
 */
export function extractMessages(payload) {
  const out = [];
  if (payload?.object !== 'whatsapp_business_account') return out;
  for (const entry of payload.entry ?? []) {
    for (const change of entry.changes ?? []) {
      if (change.field !== 'messages') continue;
      const value = change.value ?? {};
      const names = new Map(
        (value.contacts ?? []).map((c) => [c.wa_id, c.profile?.name]),
      );
      for (const msg of value.messages ?? []) {
        const text = msg.type === 'text' ? msg.text?.body : describeNonText(msg);
        if (!text) continue;
        out.push({
          id: msg.id,
          from: msg.from,
          name: names.get(msg.from) || null,
          type: msg.type,
          text: String(text).trim(),
          timestamp: Number(msg.timestamp) * 1000 || Date.now(),
          phoneNumberId: value.metadata?.phone_number_id || null,
        });
      }
    }
  }
  return out;
}

/**
 * Split a long reply into WhatsApp-sized chunks, preferring paragraph,
 * then line, then sentence, then word boundaries.
 */
export function chunkText(text, limit = MAX_TEXT_LENGTH) {
  const chunks = [];
  let rest = String(text).trim();
  while (rest.length > limit) {
    const window = rest.slice(0, limit);
    let cut = -1;
    for (const sep of ['\n\n', '\n', '. ', ' ']) {
      const at = window.lastIndexOf(sep);
      if (at > limit * 0.5) {
        cut = at + sep.length;
        break;
      }
    }
    if (cut === -1) cut = limit;
    chunks.push(rest.slice(0, cut).trim());
    rest = rest.slice(cut).trim();
  }
  if (rest) chunks.push(rest);
  return chunks;
}

/** Minimal WhatsApp Cloud API client. */
export class WhatsAppClient {
  constructor({ token, phoneNumberId, graphVersion = 'v21.0', fetchImpl = fetch }) {
    this.token = token;
    this.url = `https://graph.facebook.com/${graphVersion}/${phoneNumberId}/messages`;
    this.fetch = fetchImpl;
  }

  async #post(body) {
    const res = await this.fetch(this.url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ messaging_product: 'whatsapp', ...body }),
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => '');
      throw new Error(`WhatsApp API ${res.status}: ${detail.slice(0, 500)}`);
    }
    return res.json().catch(() => ({}));
  }

  /** Send a text, split into several messages if it is too long. */
  async sendText(to, text, { replyTo } = {}) {
    const results = [];
    const parts = chunkText(text);
    for (const [i, body] of parts.entries()) {
      results.push(await this.#post({
        recipient_type: 'individual',
        to,
        type: 'text',
        text: { body, preview_url: true },
        ...(replyTo && i === 0 ? { context: { message_id: replyTo } } : {}),
      }));
    }
    return results;
  }

  /** Mark a message as read and show the typing indicator while we think. */
  async markReadAndTyping(messageId) {
    return this.#post({
      status: 'read',
      message_id: messageId,
      typing_indicator: { type: 'text' },
    });
  }
}
