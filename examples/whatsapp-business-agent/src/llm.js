/** Thin client for FreeLLMAPI's OpenAI-compatible /chat/completions. */
export class LlmClient {
  constructor({ baseUrl, apiKey, model = 'auto', temperature = 0.4, maxTokens = 600, timeoutMs = 45_000, fetchImpl = fetch }) {
    this.url = `${baseUrl.replace(/\/+$/, '')}/chat/completions`;
    this.apiKey = apiKey;
    this.model = model;
    this.temperature = temperature;
    this.maxTokens = maxTokens;
    this.timeoutMs = timeoutMs;
    this.fetch = fetchImpl;
  }

  async complete(messages) {
    const res = await this.fetch(this.url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: this.model,
        messages,
        temperature: this.temperature,
        max_tokens: this.maxTokens,
        stream: false,
      }),
      signal: AbortSignal.timeout(this.timeoutMs),
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => '');
      throw new Error(`FreeLLMAPI ${res.status}: ${detail.slice(0, 500)}`);
    }
    const data = await res.json();
    const content = data?.choices?.[0]?.message?.content;
    const text = Array.isArray(content)
      ? content.map((p) => (typeof p === 'string' ? p : p?.text ?? '')).join('')
      : content;
    if (!text || !String(text).trim()) throw new Error('FreeLLMAPI returned an empty reply');
    return { text: stripThinking(String(text)), model: data.model || this.model };
  }
}

/** Some free reasoning models leak <think>…</think> blocks; never send those to customers. */
export function stripThinking(text) {
  return text.replace(/<think>[\s\S]*?<\/think>/gi, '').replace(/^[\s\S]*?<\/think>/i, '').trim();
}
