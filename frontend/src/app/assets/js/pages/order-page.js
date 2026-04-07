import { Dom } from "../core/dom.js";
import { Validator } from "../core/validator.js";
import { BasePublicPage } from "../shared/base-public-page.js";

export class OrderPage extends BasePublicPage {
  constructor({ publicApi, notifier, siteShell, cartStore }) {
    super({ publicApi, notifier, siteShell });
    this.cartStore = cartStore;
    this.state = {
      categories: [],
      menuItems: [],
      activeCategoryId: null,
      cartItems: [],
      lastOrder: null,
    };
  }

  async onReady() {
    this.state.cartItems = this.cartStore.getItems();
    this.#bindFilters();
    this.#bindMenuActions();
    this.#bindCartActions();
    this.#bindCheckout();
    await this.#loadMenuData();
    this.#renderCart();
  }

  async #loadMenuData() {
    const [categories, menuItems] = await Promise.all([
      this.publicApi.getMenuCategories(true),
      this.publicApi.getMenuItems({ onlyAvailable: true }),
    ]);

    this.state.categories = Array.isArray(categories) ? categories : [];
    this.state.menuItems = Array.isArray(menuItems) ? menuItems : [];

    this.#renderCategoryFilters();
    this.#renderMenuItems();
  }

  #bindFilters() {
    const container = Dom.query("[data-order-category-filters]");
    container?.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) {
        return;
      }

      const categoryId = target.dataset.categoryFilter;
      if (!categoryId && categoryId !== "all") {
        return;
      }

      this.state.activeCategoryId = categoryId === "all" ? null : Number(categoryId);
      this.#renderCategoryFilters();
      this.#renderMenuItems();
    });
  }

  #bindMenuActions() {
    const container = Dom.query("[data-order-menu-list]");
    container?.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement) || !target.dataset.addMenuItemId) {
        return;
      }

      const id = Number(target.dataset.addMenuItemId);
      const source = this.state.menuItems.find((item) => Number(item.id) === id);
      if (!source) {
        return;
      }

      const quantityInput = Dom.query(`[data-menu-qty-input="${id}"]`);
      const quantity = Number(quantityInput instanceof HTMLInputElement ? quantityInput.value : 1);
      if (!Number.isFinite(quantity) || quantity < 1) {
        this.notifier.error("Quantity must be at least 1.");
        return;
      }

      this.state.cartItems = this.cartStore.addItem({
        menu_item_id: id,
        name: source.name,
        price: Number(source.price) || 0,
        quantity,
        special_note: "",
      });

      this.#renderCart();
      this.notifier.success(`${source.name} added to cart.`);
    });
  }

  #bindCartActions() {
    const container = Dom.query("[data-order-cart-items]");

    container?.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement) || !target.dataset.removeCartItemId) {
        return;
      }

      const id = Number(target.dataset.removeCartItemId);
      this.state.cartItems = this.cartStore.removeItem(id);
      this.#renderCart();
    });

    container?.addEventListener("change", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) {
        return;
      }

      if (target.dataset.cartQtyId && target instanceof HTMLInputElement) {
        const id = Number(target.dataset.cartQtyId);
        this.state.cartItems = this.cartStore.updateQuantity(id, Number(target.value));
        this.#renderCart();
      }

      if (target.dataset.cartNoteId && target instanceof HTMLInputElement) {
        const id = Number(target.dataset.cartNoteId);
        this.state.cartItems = this.cartStore.updateNote(id, target.value);
      }
    });

    const clearButton = Dom.query("[data-clear-cart]");
    clearButton?.addEventListener("click", () => {
      this.cartStore.clear();
      this.state.cartItems = [];
      this.#renderCart();
      this.notifier.success("Cart cleared.");
    });
  }

  #bindCheckout() {
    const form = Dom.query("[data-order-checkout-form]");
    form?.addEventListener("submit", async (event) => {
      event.preventDefault();

      if (this.state.cartItems.length === 0) {
        this.notifier.error("Cart is empty. Add menu items first.");
        return;
      }

      const formData = new FormData(form);
      const orderType = String(formData.get("order_type") || "dine_in").trim();
      const notes = String(formData.get("notes") || "").trim() || null;
      const taxRate = Number(formData.get("tax_rate") || 0.12);

      const validation = Validator.validate(
        { orderType, taxRate },
        [
          {
            field: "orderType",
            test: (value) => ["dine_in", "takeaway", "delivery"].includes(String(value)),
            message: "Invalid order type.",
          },
          {
            field: "taxRate",
            test: (value) => Number.isFinite(Number(value)) && Number(value) >= 0,
            message: "Invalid tax rate.",
          },
        ]
      );

      if (!validation.valid) {
        this.notifier.error(Object.values(validation.errors)[0]);
        return;
      }

      const payload = {
        order_type: orderType,
        notes,
        tax_rate: Number(taxRate),
        items: this.state.cartItems.map((item) => ({
          menu_item_id: item.menu_item_id,
          quantity: item.quantity,
          special_note: item.special_note || null,
        })),
      };

      const submit = form.querySelector("button[type='submit']");
      submit?.setAttribute("disabled", "disabled");

      try {
        const created = await this.publicApi.createOrder(payload);
        this.state.lastOrder = created;
        this.cartStore.clear();
        this.state.cartItems = [];
        this.#renderCart();
        this.#renderOrderSuccess();
        form.reset();
        this.notifier.success(`Order ${created.order_number || ""} submitted.`);
      } catch (error) {
        this.notifier.error(error.message || "Order submission failed.");
      } finally {
        submit?.removeAttribute("disabled");
      }
    });
  }

  #renderCategoryFilters() {
    const container = Dom.query("[data-order-category-filters]");
    if (!container) {
      return;
    }

    const allActive = this.state.activeCategoryId === null;
    const nodes = [
      `<button class="btn ${allActive ? "btn-primary" : "btn-secondary"}" type="button" data-category-filter="all">All</button>`,
      ...this.state.categories.map((category) => {
        const active = Number(category.id) === this.state.activeCategoryId;
        return `<button class="btn ${active ? "btn-primary" : "btn-secondary"}" type="button" data-category-filter="${category.id}">${category.name}</button>`;
      }),
    ];

    container.innerHTML = nodes.join("");
  }

  #renderMenuItems() {
    const container = Dom.query("[data-order-menu-list]");
    if (!container) {
      return;
    }

    const rows = this.state.menuItems.filter((item) => {
      if (this.state.activeCategoryId === null) {
        return true;
      }
      return Number(item.category_id) === this.state.activeCategoryId;
    });

    if (rows.length === 0) {
      container.innerHTML = `<div class="empty-state">No menu items for this category.</div>`;
      return;
    }

    container.innerHTML = rows
      .map(
        (item) => `
          <article class="menu-item">
            <h3>${item.name || "Menu item"}</h3>
            <p class="text-muted">${item.description || "No description."}</p>
            <div class="listing-meta">
              <span class="pill pill--neutral">${item.category_name || "General"}</span>
              <span class="pill pill--warn">${Dom.toTitle(item.spice_level || "none")}</span>
            </div>
            <div class="menu-item__price">${Dom.formatCurrencyPhp(item.price)}</div>
            <div class="order-item-actions">
              <input type="number" min="1" value="1" data-menu-qty-input="${item.id}" />
              <button class="btn btn-primary" type="button" data-add-menu-item-id="${item.id}">Add to cart</button>
            </div>
          </article>
        `
      )
      .join("");
  }

  #renderCart() {
    const container = Dom.query("[data-order-cart-items]");
    if (!container) {
      return;
    }

    if (this.state.cartItems.length === 0) {
      container.innerHTML = `<div class="empty-state">Your cart is empty.</div>`;
      this.#renderCartSummary();
      return;
    }

    container.innerHTML = `
      <div class="cart-list">
        ${this.state.cartItems
          .map(
            (item) => `
              <article class="cart-item">
                <div>
                  <h4>${item.name}</h4>
                  <div class="text-muted">${Dom.formatCurrencyPhp(item.price)} each</div>
                </div>
                <div class="cart-item-controls">
                  <label>
                    Qty
                    <input type="number" min="1" value="${item.quantity}" data-cart-qty-id="${item.menu_item_id}" />
                  </label>
                  <label>
                    Note
                    <input type="text" value="${item.special_note || ""}" data-cart-note-id="${item.menu_item_id}" />
                  </label>
                  <button class="btn btn-subtle" type="button" data-remove-cart-item-id="${item.menu_item_id}">Remove</button>
                </div>
              </article>
            `
          )
          .join("")}
      </div>
    `;

    this.#renderCartSummary();
  }

  #renderCartSummary() {
    const subtotal = this.state.cartItems.reduce((sum, item) => sum + Number(item.price || 0) * Number(item.quantity || 0), 0);
    Dom.text(Dom.query("[data-cart-subtotal]"), Dom.formatCurrencyPhp(subtotal), "PHP 0.00");
    Dom.text(Dom.query("[data-cart-item-count]"), `${this.state.cartItems.length} item(s)`, "0 item(s)");
  }

  #renderOrderSuccess() {
    const target = Dom.query("[data-order-success]");
    if (!target || !this.state.lastOrder) {
      return;
    }

    const order = this.state.lastOrder;
    target.innerHTML = `
      <div class="order-success card">
        <p class="kicker">Order submitted</p>
        <h3>${order.order_number || "Order Created"}</h3>
        <p class="text-muted">Status: ${Dom.toTitle(order.status || "pending")}</p>
        <p class="text-muted">Total: ${Dom.formatCurrencyPhp(order.total_amount || 0)}</p>
      </div>
    `;
  }
}
