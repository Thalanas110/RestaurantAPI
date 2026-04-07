export class CartStore {
  constructor(storage = window.localStorage, key = "restaurant_order_cart") {
    this.storage = storage;
    this.key = key;
  }

  getItems() {
    const parsed = this.#readRaw();
    if (!Array.isArray(parsed)) {
      return [];
    }

    return parsed
      .map((item) => this.#normalize(item))
      .filter((item) => item !== null);
  }

  setItems(items) {
    const normalized = (Array.isArray(items) ? items : [])
      .map((item) => this.#normalize(item))
      .filter((item) => item !== null);

    this.storage.setItem(this.key, JSON.stringify(normalized));
    return normalized;
  }

  addItem(payload) {
    const item = this.#normalize(payload);
    if (!item) {
      return this.getItems();
    }

    const items = this.getItems();
    const existing = items.find((row) => row.menu_item_id === item.menu_item_id);
    if (existing) {
      existing.quantity += item.quantity;
      if (item.special_note) {
        existing.special_note = item.special_note;
      }
      return this.setItems(items);
    }

    items.push(item);
    return this.setItems(items);
  }

  updateQuantity(menuItemId, quantity) {
    const items = this.getItems();
    const id = Number(menuItemId);
    const next = Number(quantity);

    const row = items.find((item) => item.menu_item_id === id);
    if (!row) {
      return items;
    }

    row.quantity = Number.isFinite(next) ? Math.max(1, Math.floor(next)) : row.quantity;
    return this.setItems(items);
  }

  updateNote(menuItemId, note) {
    const items = this.getItems();
    const id = Number(menuItemId);
    const row = items.find((item) => item.menu_item_id === id);
    if (!row) {
      return items;
    }

    row.special_note = String(note || "").trim();
    return this.setItems(items);
  }

  removeItem(menuItemId) {
    const id = Number(menuItemId);
    return this.setItems(this.getItems().filter((item) => item.menu_item_id !== id));
  }

  clear() {
    this.storage.removeItem(this.key);
  }

  #readRaw() {
    const raw = this.storage.getItem(this.key);
    if (!raw) {
      return [];
    }

    try {
      return JSON.parse(raw);
    } catch {
      return [];
    }
  }

  #normalize(item) {
    if (!item || typeof item !== "object") {
      return null;
    }

    const menuItemId = Number(item.menu_item_id);
    const quantity = Number(item.quantity);
    if (!Number.isFinite(menuItemId) || menuItemId <= 0 || !Number.isFinite(quantity) || quantity <= 0) {
      return null;
    }

    return {
      menu_item_id: menuItemId,
      name: String(item.name || "").trim() || `Item #${menuItemId}`,
      price: Number(item.price) || 0,
      quantity: Math.max(1, Math.floor(quantity)),
      special_note: String(item.special_note || "").trim(),
    };
  }
}
