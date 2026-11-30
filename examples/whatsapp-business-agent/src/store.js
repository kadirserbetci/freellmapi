/**
 * In-memory conversation state. Good for a single process; swap this class
 * for a Redis/SQLite-backed one with the same methods to run several replicas.
 */
export class ConversationStore {
  constructor({ historyTurns = 12, ttlMs = 12 * 3600_000, now = () => Date.now() } = {}) {
    this.maxMessages = Math.max(2, historyTurns * 2);
    this.ttlMs = ttlMs;
    this.now = now;
    this.users = new Map();
    this.seen = new Map(); // message id -> time, for webhook retry de-duplication
  }

  get(waId) {
    let user = this.users.get(waId);
    const now = this.now();
    if (user && this.ttlMs && now - user.updatedAt > this.ttlMs) {
      // Conversation went cold: forget the chat, keep opt-out and handoff flags.
      user.history = [];
    }
    if (!user) {
      user = { waId, name: null, history: [], updatedAt: now, handoffUntil: 0, optedOut: false, hits: [] };
      this.users.set(waId, user);
    }
    return user;
  }

  append(waId, role, content) {
    const user = this.get(waId);
    user.history.push({ role, content });
    if (user.history.length > this.maxMessages) {
      user.history.splice(0, user.history.length - this.maxMessages);
    }
    // Never start the window on an assistant turn.
    while (user.history[0]?.role === 'assistant') user.history.shift();
    user.updatedAt = this.now();
  }

  reset(waId) {
    const user = this.get(waId);
    user.history = [];
  }

  /** True the first time an id is seen, false for Meta's retries. */
  markSeen(messageId) {
    if (!messageId) return true;
    if (this.seen.has(messageId)) return false;
    this.seen.set(messageId, this.now());
    if (this.seen.size > 5000) {
      // Map keeps insertion order: drop the oldest half.
      let drop = this.seen.size - 2500;
      for (const key of this.seen.keys()) {
        if (drop-- <= 0) break;
        this.seen.delete(key);
      }
    }
    return true;
  }

  /** Sliding one-minute window. Returns false when the user is over the limit. */
  allow(waId, perMinute) {
    if (!perMinute) return true;
    const user = this.get(waId);
    const now = this.now();
    user.hits = user.hits.filter((t) => now - t < 60_000);
    if (user.hits.length >= perMinute) return false;
    user.hits.push(now);
    return true;
  }
}
