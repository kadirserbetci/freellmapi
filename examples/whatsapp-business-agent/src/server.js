import { createServer } from 'node:http';
import { pathToFileURL } from 'node:url';
import { loadConfig } from './config.js';
import { WhatsAppAgent } from './agent.js';
import { ConversationStore } from './store.js';
import { LlmClient } from './llm.js';
import { WhatsAppClient, extractMessages, handleVerification, verifySignature } from './whatsapp.js';

const MAX_BODY = 1024 * 1024;

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on('data', (c) => {
      size += c.length;
      if (size > MAX_BODY) {
        reject(Object.assign(new Error('body too large'), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

export function createApp({ config, agent, logger = console }) {
  return createServer(async (req, res) => {
    const url = new URL(req.url, 'http://localhost');
    const send = (status, body = '', type = 'text/plain') => {
      res.writeHead(status, { 'Content-Type': type });
      res.end(body);
    };

    try {
      if (req.method === 'GET' && url.pathname === '/health') {
        return send(200, JSON.stringify({ ok: true }), 'application/json');
      }

      if (url.pathname !== '/webhook') return send(404, 'not found');

      if (req.method === 'GET') {
        const challenge = handleVerification(url.searchParams, config.whatsapp.verifyToken);
        return challenge === null ? send(403, 'forbidden') : send(200, challenge);
      }

      if (req.method === 'POST') {
        const raw = await readBody(req);
        if (!verifySignature(raw, req.headers['x-hub-signature-256'], config.whatsapp.appSecret)) {
          logger.warn('[server] rejected webhook with bad signature');
          return send(401, 'bad signature');
        }
        let payload;
        try {
          payload = JSON.parse(raw.toString('utf8'));
        } catch {
          return send(400, 'bad json');
        }
        // Ack immediately: Meta retries if we take too long, and the LLM can be slow.
        send(200, 'ok');
        for (const msg of extractMessages(payload)) {
          if (msg.phoneNumberId && msg.phoneNumberId !== config.whatsapp.phoneNumberId) continue;
          agent.enqueue(msg);
        }
        return undefined;
      }

      return send(405, 'method not allowed');
    } catch (err) {
      logger.error(`[server] ${err.stack || err.message}`);
      if (!res.headersSent) send(err.status || 500, 'error');
      return undefined;
    }
  });
}

export function main() {
  const config = loadConfig();
  const store = new ConversationStore({
    historyTurns: config.agent.historyTurns,
    ttlMs: config.agent.conversationTtlMs,
  });
  const agent = new WhatsAppAgent({
    config,
    store,
    llm: new LlmClient(config.llm),
    whatsapp: new WhatsAppClient(config.whatsapp),
  });
  const server = createApp({ config, agent });
  server.listen(config.port, () => {
    console.log(`[server] WhatsApp agent for "${config.agent.businessName}" listening on :${config.port}`);
    console.log(`[server] webhook: POST/GET /webhook · LLM: ${config.llm.baseUrl} (model ${config.llm.model})`);
    if (!config.agent.knowledge) console.warn('[server] no KNOWLEDGE_FILE loaded; the agent will hand off most questions');
  });
  return server;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  main();
}
