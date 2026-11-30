import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { WhatsAppClient, chunkText, extractMessages, handleVerification, verifySignature } from '../src/whatsapp.js';
import { stripThinking } from '../src/llm.js';
import { webhookPayload } from './helpers.js';

test('verifySignature accepts the right HMAC and rejects anything else', () => {
  const body = Buffer.from('{"a":1}');
  const sig = `sha256=${createHmac('sha256', 's3cret').update(body).digest('hex')}`;
  assert.equal(verifySignature(body, sig, 's3cret'), true);
  assert.equal(verifySignature(body, sig, 'other'), false);
  assert.equal(verifySignature(Buffer.from('{"a":2}'), sig, 's3cret'), false);
  assert.equal(verifySignature(body, undefined, 's3cret'), false);
  assert.equal(verifySignature(body, 'sha256=zz', 's3cret'), false);
  assert.equal(verifySignature(body, sig, ''), false);
});

test('handleVerification echoes the challenge only for the right token', () => {
  const q = (t) => new URLSearchParams({ 'hub.mode': 'subscribe', 'hub.verify_token': t, 'hub.challenge': '42' });
  assert.equal(handleVerification(q('tok'), 'tok'), '42');
  assert.equal(handleVerification(q('nope'), 'tok'), null);
  assert.equal(handleVerification(q(''), ''), null);
});

test('extractMessages flattens text, interactive and media; skips statuses and reactions', () => {
  const payload = webhookPayload([
    { from: '905551112233', id: 'm1', timestamp: '1700000000', type: 'text', text: { body: ' Merhaba ' } },
    { from: '905551112233', id: 'm2', timestamp: '1700000001', type: 'interactive', interactive: { type: 'button_reply', button_reply: { id: 'b1', title: 'Menü' } } },
    { from: '905551112233', id: 'm3', timestamp: '1700000002', type: 'image', image: { caption: 'bu ne?' } },
    { from: '905551112233', id: 'm4', timestamp: '1700000003', type: 'reaction', reaction: { emoji: '👍' } },
  ]);
  payload.entry[0].changes.push({ field: 'messages', value: { statuses: [{ id: 'x', status: 'read' }] } });

  const out = extractMessages(payload);
  assert.deepEqual(out.map((m) => [m.id, m.text]), [
    ['m1', 'Merhaba'],
    ['m2', 'Menü'],
    ['m3', '[Customer sent a image with caption: bu ne?]'],
  ]);
  assert.equal(out[0].name, 'Ayşe');
  assert.equal(out[0].phoneNumberId, '111');
  assert.equal(out[0].timestamp, 1_700_000_000_000);
  assert.deepEqual(extractMessages({ object: 'page' }), []);
});

test('chunkText keeps every chunk under the limit and loses no words', () => {
  const text = Array.from({ length: 300 }, (_, i) => `Sentence number ${i} is here.`).join(' ');
  const chunks = chunkText(text, 500);
  assert.ok(chunks.length > 1);
  for (const c of chunks) assert.ok(c.length <= 500);
  assert.equal(chunks.join(' '), text);
  assert.deepEqual(chunkText('short'), ['short']);
  assert.ok(chunkText('x'.repeat(1200), 500).every((c) => c.length <= 500));
});

test('WhatsAppClient sends the Cloud API shape and splits long replies', async () => {
  const calls = [];
  const client = new WhatsAppClient({
    token: 'TOKEN',
    phoneNumberId: '111',
    fetchImpl: async (url, init) => {
      calls.push({ url, init, body: JSON.parse(init.body) });
      return new Response('{"messages":[{"id":"x"}]}', { status: 200 });
    },
  });
  await client.sendText('905551112233', 'a '.repeat(3000), { replyTo: 'wamid.1' });
  assert.equal(calls.length, 2);
  assert.equal(calls[0].url, 'https://graph.facebook.com/v21.0/111/messages');
  assert.equal(calls[0].init.headers.Authorization, 'Bearer TOKEN');
  assert.equal(calls[0].body.messaging_product, 'whatsapp');
  assert.equal(calls[0].body.type, 'text');
  assert.equal(calls[0].body.context.message_id, 'wamid.1');
  assert.equal(calls[1].body.context, undefined);

  await client.markReadAndTyping('wamid.9');
  assert.deepEqual(calls[2].body, {
    messaging_product: 'whatsapp', status: 'read', message_id: 'wamid.9', typing_indicator: { type: 'text' },
  });
});

test('WhatsAppClient surfaces API errors', async () => {
  const client = new WhatsAppClient({ token: 't', phoneNumberId: '1', fetchImpl: async () => new Response('{"error":"bad"}', { status: 400 }) });
  await assert.rejects(client.sendText('1', 'hi'), /WhatsApp API 400/);
});

test('stripThinking removes reasoning blocks', () => {
  assert.equal(stripThinking('<think>secret plan</think>\nMerhaba!'), 'Merhaba!');
  assert.equal(stripThinking('dangling reasoning</think> Hi'), 'Hi');
  assert.equal(stripThinking('Plain'), 'Plain');
});
