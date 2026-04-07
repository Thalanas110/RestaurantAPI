export class AuthStore {
  constructor(storage = window.sessionStorage) {
    this.storage = storage;
    this.tokenKey = "restaurant_admin_token";
    this.adminKey = "restaurant_admin_me";
  }

  getToken() {
    return this.storage.getItem(this.tokenKey);
  }

  setToken(token) {
    if (!token) {
      this.storage.removeItem(this.tokenKey);
      return;
    }

    this.storage.setItem(this.tokenKey, token);
  }

  clearToken() {
    this.storage.removeItem(this.tokenKey);
  }

  getAdmin() {
    const raw = this.storage.getItem(this.adminKey);
    if (!raw) {
      return null;
    }

    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }

  setAdmin(admin) {
    if (!admin) {
      this.storage.removeItem(this.adminKey);
      return;
    }

    this.storage.setItem(this.adminKey, JSON.stringify(admin));
  }

  clear() {
    this.clearToken();
    this.setAdmin(null);
  }
}
