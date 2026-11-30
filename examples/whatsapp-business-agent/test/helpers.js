import { loadConfig } from '../src/config.js';

export function testConfig(overrides = {}) {
  const config = loadConfig({
    FREELLMAPI_API_KEY: 'k',
    WHATSAPP_TOKEN: 't',
    WHATSAPP_PHONE_NUMBER_ID: '111',
    WHATSAPP_APP_SECRET: 'secret',
    WHATSAPP_VERIFY_TOKEN: 'verify-me',
    BUSINESS_NAME: 'Acme Kafe',
    OPERATOR_WHATSAPP: '+90 555 000 0000',
    RATE_LIMIT_PER_MINUTE: '3',
    ...overrides,
  });
  config.agent.knowledge = 'Hours: 08:00-22:00';
  return config;
}

export function fakeWhatsApp() {
  const sent = [];
  return {
    sent,
    typing: [],
    async sendText(to, text) { sent.push({ to, text }); return [{}]; },
    async markReadAndTyping(id) { this.typing.push(id); },
  };
}

export function fakeLlm(replies) {
  const calls = [];
  const queue = Array.isArray(replies) ? [...replies] : null;
  return {
    calls,
    async complete(messages) {
      calls.push(messages);
      const next = queue ? queue.shift() : replies;
      if (next instanceof Error) throw next;
      return { text: next, model: 'fake' };
    },
  };
}

export const silentLogger = { info() {}, warn() {}, error() {} };

let seq = 0;
export function inbound(text, from = '905551112233', extra = {}) {
  seq += 1;
  return { id: `wamid.${seq}`, from, name: 'Ayşe', type: 'text', text, timestamp: Date.now(), phoneNumberId: '111', ...extra };
}

export function webhookPayload(messages, { phoneNumberId = '111' } = {}) {
  return {
    object: 'whatsapp_business_account',
    entry: [{
      id: 'WABA',
      changes: [{
        field: 'messages',
        value: {
          messaging_product: 'whatsapp',
          metadata: { display_phone_number: '15550000000', phone_number_id: phoneNumberId },
          contacts: [{ wa_id: '905551112233', profile: { name: 'Ayşe' } }],
          messages,
        },
      }],
    }],
  };
}
