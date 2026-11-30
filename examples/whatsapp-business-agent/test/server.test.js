import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { once } from 'node:events';
import { createApp } from '../src/server.js';
import { LlmClient } from '../src/llm.js';
import { WhatsAppAgent } from '../src/agent.js';
import { ConversationStore } from '../src/store.js';
import { WhatsAppClient } from '../src/whatsapp.js';
import { silentLogger, testConfig, webhookPayload } from './helpers.js';

async function start() {
  const config = testConfig();
  const outbound = [];
  const realFetch = fetch;
  // Stand-ins for FreeLLMAPI and the Graph API.
  const fakeFetch = async (url, init) => {
    const body = JSON.parse(init.body);
    outbound.push({ url, body, auth: init.headers.Authorization });
    if (url.endsWith('/chat/completions')) {
      return Response.json({ model: 'groq/llama', choices: [{ message: { role: 'assistant', content: 'Merhaba Ayşe! 08:00-22:00 açığız.' } }] });
    }
    return Response.json({ messages: [{ id: 'wamid.out' }] });
  };
  const agent = new WhatsAppAgent({
    config,
    store: new ConversationStore(),
    llm: new LlmClient({ ...config.llm, fetchImpl: fakeFetch }),
    whatsapp: new WhatsAppClient({ ...config.whatsapp, fetchImpl: fakeFetch }),
    logger: silentLogger,
  });
  const server = createApp({ config, agent, logger: silentLogger });
  server.listen(0);
  await once(server, 'listening');
  const base = `http://127.0.0.1:${server.address().port}`;
  return { server, base, outbound, agent, realFetch };
}

function sign(body) {
  return `sha256=${createHmac('sha256', 'secret').update(body).digest('hex')}`;
}

test('GET /webhook performs the Meta verification handshake', async (t) => {
  const { server, base } = await start();
  t.after(() => server.close());
  const ok = await fetch(`${base}/webhook?hub.mode=subscribe&hub.verify_token=verify-me&hub.challenge=1158201444`);
  assert.equal(ok.status, 200);
  assert.equal(await ok.text(), '1158201444');
  const bad = await fetch(`${base}/webhook?hub.mode=subscribe&hub.verify_token=wrong&hub.challenge=1`);
  assert.equal(bad.status, 403);
  assert.equal((await fetch(`${base}/health`)).status, 200);
  assert.equal((await fetch(`${base}/nope`)).status, 404);
});

test('POST /webhook rejects unsigned payloads', async (t) => {
  const { server, base, outbound } = await start();
  t.after(() => server.close());
  const body = JSON.stringify(webhookPayload([{ from: '905551112233', id: 'x', timestamp: '1', type: 'text', text: { body: 'hi' } }]));
  const res = await fetch(`${base}/webhook`, { method: 'POST', body, headers: { 'x-hub-signature-256': 'sha256=00' } });
  assert.equal(res.status, 401);
  assert.equal(outbound.length, 0);
});

test('signed inbound text goes FreeLLMAPI -> WhatsApp end to end', async (t) => {
  const { server, base, outbound, agent } = await start();
  t.after(() => server.close());
  const body = JSON.stringify(webhookPayload([
    { from: '905551112233', id: 'wamid.in1', timestamp: '1700000000', type: 'text', text: { body: 'Kaçta açıksınız?' } },
  ]));
  const res = await fetch(`${base}/webhook`, { method: 'POST', body, headers: { 'x-hub-signature-256': sign(body), 'content-type': 'application/json' } });
  assert.equal(res.status, 200);
  await Promise.all(agent.queues.values());
  await new Promise((r) => setImmediate(r));

  const llmCall = outbound.find((o) => o.url === 'http://localhost:3001/v1/chat/completions');
  assert.ok(llmCall, 'called FreeLLMAPI');
  assert.equal(llmCall.auth, 'Bearer k');
  assert.equal(llmCall.body.model, 'auto');
  assert.equal(llmCall.body.messages.at(-1).content, 'Kaçta açıksınız?');

  const reply = outbound.find((o) => o.body.type === 'text');
  assert.equal(reply.url, 'https://graph.facebook.com/v21.0/111/messages');
  assert.equal(reply.auth, 'Bearer t');
  assert.equal(reply.body.to, '905551112233');
  assert.equal(reply.body.text.body, 'Merhaba Ayşe! 08:00-22:00 açığız.');
  assert.ok(outbound.some((o) => o.body.status === 'read' && o.body.message_id === 'wamid.in1'));
});

test('messages for another phone number id are ignored', async (t) => {
  const { server, base, outbound, agent } = await start();
  t.after(() => server.close());
  const body = JSON.stringify(webhookPayload(
    [{ from: '905551112233', id: 'wamid.other', timestamp: '1', type: 'text', text: { body: 'hi' } }],
    { phoneNumberId: '999' },
  ));
  const res = await fetch(`${base}/webhook`, { method: 'POST', body, headers: { 'x-hub-signature-256': sign(body) } });
  assert.equal(res.status, 200);
  await Promise.all(agent.queues.values());
  assert.equal(outbound.length, 0);
});

test('loadConfig reports missing variables', async () => {
  const { loadConfig } = await import('../src/config.js');
  assert.throws(() => loadConfig({}), /FREELLMAPI_API_KEY, WHATSAPP_TOKEN/);
});
