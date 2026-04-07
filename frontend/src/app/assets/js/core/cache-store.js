export class CacheStore {
  constructor() {
    this.store = new Map();
  }

  get(key) {
    const found = this.store.get(key);
    if (!found) {
      return null;
    }

    if (found.expiresAt !== null && Date.now() > found.expiresAt) {
      this.store.delete(key);
      return null;
    }

    return found.value;
  }

  set(key, value, ttlMs = null) {
    const expiresAt = typeof ttlMs === "number" ? Date.now() + ttlMs : null;
    this.store.set(key, { value, expiresAt });
  }

  clear(key) {
    if (key) {
      this.store.delete(key);
      return;
    }
    this.store.clear();
  }
}
