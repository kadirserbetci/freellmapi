import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const REQUIRED = [
  'FREELLMAPI_API_KEY',
  'WHATSAPP_TOKEN',
  'WHATSAPP_PHONE_NUMBER_ID',
  'WHATSAPP_APP_SECRET',
  'WHATSAPP_VERIFY_TOKEN',
];

function int(value, fallback) {
  const n = Number.parseInt(value ?? '', 10);
  return Number.isFinite(n) && n >= 0 ? n : fallback;
}

function num(value, fallback) {
  const n = Number.parseFloat(value ?? '');
  return Number.isFinite(n) ? n : fallback;
}

export function loadKnowledge(path, baseDir = process.cwd()) {
  if (!path) return '';
  try {
    return readFileSync(resolve(baseDir, path), 'utf8').trim();
  } catch (err) {
    console.warn(`[config] could not read KNOWLEDGE_FILE ${path}: ${err.message}`);
    return '';
  }
}

export function loadConfig(env = process.env, { strict = true } = {}) {
  if (strict) {
    const missing = REQUIRED.filter((k) => !env[k]);
    if (missing.length) {
      throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
    }
  }

  return {
    port: int(env.PORT, 8080),
    llm: {
      baseUrl: (env.FREELLMAPI_BASE_URL || 'http://localhost:3001/v1').replace(/\/+$/, ''),
      apiKey: env.FREELLMAPI_API_KEY || '',
      model: env.LLM_MODEL || 'auto',
      temperature: num(env.LLM_TEMPERATURE, 0.4),
      maxTokens: int(env.LLM_MAX_TOKENS, 600),
      timeoutMs: int(env.LLM_TIMEOUT_MS, 45_000),
    },
    whatsapp: {
      token: env.WHATSAPP_TOKEN || '',
      phoneNumberId: env.WHATSAPP_PHONE_NUMBER_ID || '',
      appSecret: env.WHATSAPP_APP_SECRET || '',
      verifyToken: env.WHATSAPP_VERIFY_TOKEN || '',
      graphVersion: env.WHATSAPP_GRAPH_VERSION || 'v21.0',
    },
    agent: {
      businessName: env.BUSINESS_NAME || 'our business',
      knowledge: loadKnowledge(env.KNOWLEDGE_FILE),
      language: env.AGENT_LANGUAGE || 'auto',
      historyTurns: int(env.HISTORY_TURNS, 12),
      conversationTtlMs: int(env.CONVERSATION_TTL_MINUTES, 720) * 60_000,
      rateLimitPerMinute: int(env.RATE_LIMIT_PER_MINUTE, 8),
      operatorNumber: (env.OPERATOR_WHATSAPP || '').replace(/\D/g, ''),
      handoffMs: int(env.HANDOFF_MINUTES, 240) * 60_000,
    },
  };
}
