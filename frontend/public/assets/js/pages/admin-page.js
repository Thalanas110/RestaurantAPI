import { Dom } from "../core/dom.js";
import { Validator } from "../core/validator.js";

export class AdminPage {
  constructor({ adminApi, notifier, authStore }) {
    this.adminApi = adminApi;
    this.notifier = notifier;
    this.authStore = authStore;
    this.state = {
      services: [],
      categories: [],
      menuItems: [],
      reservations: [],
      orders: [],
      contactMessages: [],
      editingServiceId: null,
    };
  }

  async init() {
    this.#bindAuthActions();
    this.#bindSidebarNavigation();
    this.#bindSectionForms();

    if (this.authStore.getToken()) {
      await this.#bootAuthorizedSession();
      return;
    }

    this.#showLogin();
  }

  async #bootAuthorizedSession() {
    try {
      const admin = await this.adminApi.me();
      this.#applyAdminIdentity(admin);
      this.#showDashboard();
      await this.#loadActiveSectionData(true);
    } catch (error) {
      this.authStore.clear();
      this.#showLogin();
      this.notifier.error("Admin session expired. Please login again.");
    }
  }

  #bindAuthActions() {
    const loginForm = Dom.query("[data-admin-login-form]");
    loginForm?.addEventListener("submit", async (event) => {
      event.preventDefault();
      const formData = new FormData(loginForm);
      const email = String(formData.get("email") || "").trim();
      const password = String(formData.get("password") || "").trim();
      const validation = Validator.validate(
        { email, password },
        [
          { field: "email", test: Validator.email, message: "Please enter a valid email." },
          {
            field: "password",
            test: (value) => Validator.minLength(value, 8),
            message: "Password must be at least 8 characters.",
          },
        ]
      );

      if (!validation.valid) {
        this.notifier.error(Object.values(validation.errors)[0]);
        return;
      }

      const loginButton = loginForm.querySelector("button[type='submit']");
      loginButton?.setAttribute("disabled", "disabled");

      try {
        const response = await this.adminApi.login(email, password);
        this.#applyAdminIdentity(response.admin || null);
        this.#showDashboard();
        this.notifier.success("Admin authenticated.");
        await this.#loadActiveSectionData(true);
      } catch (error) {
        this.notifier.error(error.message || "Admin login failed.");
      } finally {
        loginButton?.removeAttribute("disabled");
      }
    });

    const logoutButton = Dom.query("[data-admin-logout]");
    logoutButton?.addEventListener("click", async () => {
      await this.adminApi.logout();
      this.#showLogin();
      this.notifier.success("Logged out.");
    });
  }

  #bindSidebarNavigation() {
    const navButtons = Dom.queryAll("[data-admin-section-button]");
    for (const button of navButtons) {
      button.addEventListener("click", async () => {
        for (const entry of navButtons) {
          entry.classList.remove("is-active");
        }
        button.classList.add("is-active");

        const section = button.dataset.adminSectionButton;
        this.#activateSection(section);
        await this.#loadActiveSectionData(false);
      });
    }
  }

  #bindSectionForms() {
    this.#bindCompanyForm();
    this.#bindServiceForm();
    this.#bindServiceActions();
    this.#bindCategoryForm();
    this.#bindMenuItemForm();
    this.#bindReservationStatusActions();
    this.#bindOrderStatusActions();
    this.#bindContactStatusActions();
  }

  #bindCompanyForm() {
    const form = Dom.query("[data-company-form]");
    form?.addEventListener("submit", async (event) => {
      event.preventDefault();
      const formData = new FormData(form);
      const payload = {
        business_name: String(formData.get("business_name") || "").trim(),
        mission: String(formData.get("mission") || "").trim(),
        vision: String(formData.get("vision") || "").trim(),
        about_text: String(formData.get("about_text") || "").trim(),
        phone: String(formData.get("phone") || "").trim(),
        email: String(formData.get("email") || "").trim(),
        address_line: String(formData.get("address_line") || "").trim(),
        google_map_embed_url: String(formData.get("google_map_embed_url") || "").trim(),
        opening_hours_json: String(formData.get("opening_hours_json") || "").trim() || "{}",
      };

      const requiredFields = [
        "business_name",
        "mission",
        "vision",
        "about_text",
        "phone",
        "email",
        "address_line",
        "google_map_embed_url",
      ];

      const missing = requiredFields.find((field) => !Validator.required(payload[field]));
      if (missing) {
        this.notifier.error(`${Dom.toTitle(missing)} is required.`);
        return;
      }

      if (!Validator.email(payload.email)) {
        this.notifier.error("Company email is invalid.");
        return;
      }

      try {
        payload.opening_hours_json = JSON.parse(payload.opening_hours_json);
      } catch {
        this.notifier.error("Opening hours JSON is invalid.");
        return;
      }

      try {
        await this.adminApi.upsertCompanyProfile(payload);
        this.notifier.success("Company profile saved.");
      } catch (error) {
        this.notifier.error(error.message || "Unable to save profile.");
      }
    });
  }

  #bindServiceForm() {
    const form = Dom.query("[data-service-form]");
    form?.addEventListener("submit", async (event) => {
      event.preventDefault();
      const formData = new FormData(form);
      const payload = {
        title: String(formData.get("title") || "").trim(),
        description: String(formData.get("description") || "").trim(),
        icon: String(formData.get("icon") || "").trim() || null,
        is_active: formData.get("is_active") === "1",
        display_order: Number(formData.get("display_order") || 0),
      };

      if (!Validator.required(payload.title) || !Validator.required(payload.description)) {
        this.notifier.error("Service title and description are required.");
        return;
      }

      try {
        if (this.state.editingServiceId) {
          await this.adminApi.updateService(this.state.editingServiceId, payload);
          this.notifier.success("Service updated.");
        } else {
          await this.adminApi.createService(payload);
          this.notifier.success("Service created.");
        }

        this.state.editingServiceId = null;
        form.reset();
        await this.#loadServices();
      } catch (error) {
        this.notifier.error(error.message || "Unable to save service.");
      }
    });

    const resetButton = Dom.query("[data-service-reset]");
    resetButton?.addEventListener("click", () => {
      this.state.editingServiceId = null;
      form?.reset();
    });
  }

  #bindServiceActions() {
    const tableBody = Dom.query("[data-services-table-body]");
    tableBody?.addEventListener("click", async (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) {
        return;
      }

      const action = target.dataset.serviceAction;
      const id = Number(target.dataset.serviceId || 0);
      if (!action || id <= 0) {
        return;
      }

      if (action === "edit") {
        const service = this.state.services.find((row) => Number(row.id) === id);
        if (!service) {
          return;
        }

        this.state.editingServiceId = id;
        const form = Dom.query("[data-service-form]");
        if (form instanceof HTMLFormElement) {
          form.title.value = service.title || "";
          form.description.value = service.description || "";
          form.icon.value = service.icon || "";
          form.is_active.value = String(Number(service.is_active ?? 1));
          form.display_order.value = String(service.display_order ?? 0);
          form.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        return;
      }

      if (action === "delete") {
        if (!window.confirm("Delete this service?")) {
          return;
        }
        try {
          await this.adminApi.deleteService(id);
          this.notifier.success("Service deleted.");
          await this.#loadServices();
        } catch (error) {
          this.notifier.error(error.message || "Unable to delete service.");
        }
      }
    });
  }

  #bindCategoryForm() {
    const form = Dom.query("[data-category-form]");
    form?.addEventListener("submit", async (event) => {
      event.preventDefault();
      const formData = new FormData(form);
      const payload = {
        name: String(formData.get("name") || "").trim(),
        description: String(formData.get("description") || "").trim() || null,
        is_active: formData.get("is_active") === "1",
        display_order: Number(formData.get("display_order") || 0),
      };

      if (!Validator.required(payload.name)) {
        this.notifier.error("Category name is required.");
        return;
      }

      try {
        await this.adminApi.createMenuCategory(payload);
        this.notifier.success("Menu category created.");
        form.reset();
        await this.#loadMenuData();
      } catch (error) {
        this.notifier.error(error.message || "Unable to create menu category.");
      }
    });
  }

  #bindMenuItemForm() {
    const form = Dom.query("[data-menu-item-form]");
    form?.addEventListener("submit", async (event) => {
      event.preventDefault();
      const formData = new FormData(form);
      const payload = {
        category_id: Number(formData.get("category_id") || 0),
        name: String(formData.get("name") || "").trim(),
        description: String(formData.get("description") || "").trim() || null,
        price: Number(formData.get("price") || 0),
        image_url: String(formData.get("image_url") || "").trim() || null,
        is_available: formData.get("is_available") === "1",
        spice_level: String(formData.get("spice_level") || "none"),
        prep_minutes: Number(formData.get("prep_minutes") || 10),
      };

      if (!payload.category_id || !Validator.required(payload.name) || payload.price <= 0) {
        this.notifier.error("Category, item name, and price are required.");
        return;
      }

      try {
        await this.adminApi.createMenuItem(payload);
        this.notifier.success("Menu item created.");
        form.reset();
        await this.#loadMenuData();
      } catch (error) {
        this.notifier.error(error.message || "Unable to create menu item.");
      }
    });
  }

  #bindReservationStatusActions() {
    const table = Dom.query("[data-reservations-table-body]");
    table?.addEventListener("click", async (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement) || target.dataset.resAction !== "update") {
        return;
      }

      const id = Number(target.dataset.resId || 0);
      const select = Dom.query(`[data-res-status='${id}']`);
      if (!(select instanceof HTMLSelectElement) || id <= 0) {
        return;
      }

      try {
        await this.adminApi.updateReservationStatus(id, select.value);
        this.notifier.success("Reservation status updated.");
        await this.#loadReservations();
      } catch (error) {
        this.notifier.error(error.message || "Unable to update reservation status.");
      }
    });
  }

  #bindOrderStatusActions() {
    const table = Dom.query("[data-orders-table-body]");
    table?.addEventListener("click", async (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement) || target.dataset.orderAction !== "update") {
        return;
      }

      const id = Number(target.dataset.orderId || 0);
      const select = Dom.query(`[data-order-status='${id}']`);
      if (!(select instanceof HTMLSelectElement) || id <= 0) {
        return;
      }

      try {
        await this.adminApi.updateOrderStatus(id, select.value);
        this.notifier.success("Order status updated.");
        await this.#loadOrders();
      } catch (error) {
        this.notifier.error(error.message || "Unable to update order status.");
      }
    });
  }

  #bindContactStatusActions() {
    const table = Dom.query("[data-contact-table-body]");
    table?.addEventListener("click", async (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement) || target.dataset.msgAction !== "update") {
        return;
      }

      const id = Number(target.dataset.msgId || 0);
      const select = Dom.query(`[data-msg-status='${id}']`);
      if (!(select instanceof HTMLSelectElement) || id <= 0) {
        return;
      }

      try {
        await this.adminApi.updateContactMessageStatus(id, select.value);
        this.notifier.success("Message status updated.");
        await this.#loadContactMessages();
      } catch (error) {
        this.notifier.error(error.message || "Unable to update message status.");
      }
    });
  }

  async #loadActiveSectionData(initial) {
    const active = Dom.query(".admin-section.is-active")?.dataset.adminSection || "overview";
    const tasks = [this.#loadOverview()];

    if (active === "company") {
      tasks.push(this.#loadCompanyProfile());
    } else if (active === "services") {
      tasks.push(this.#loadServices());
    } else if (active === "menu") {
      tasks.push(this.#loadMenuData());
    } else if (active === "operations") {
      tasks.push(this.#loadReservations(), this.#loadOrders(), this.#loadContactMessages());
    }

    if (initial) {
      tasks.push(this.#loadCompanyProfile(), this.#loadServices(), this.#loadMenuData());
      tasks.push(this.#loadReservations(), this.#loadOrders(), this.#loadContactMessages());
    }

    await Promise.all(tasks).catch((error) => {
      this.notifier.error(error.message || "Failed loading admin data.");
    });
  }

  async #loadOverview() {
    const [summary, recentOrders, recentReservations, recentMessages] = await Promise.all([
      this.adminApi.getDashboardSummary(),
      this.adminApi.getRecentOrders(8),
      this.adminApi.getRecentReservations(8),
      this.adminApi.getRecentContactMessages(8),
    ]);

    Dom.text(Dom.query("[data-metric-customers]"), summary?.total_customers ?? 0, "0");
    Dom.text(Dom.query("[data-metric-active-reservations]"), summary?.active_reservations ?? 0, "0");
    Dom.text(Dom.query("[data-metric-active-orders]"), summary?.active_orders ?? 0, "0");
    Dom.text(Dom.query("[data-metric-unread-messages]"), summary?.unread_contact_messages ?? 0, "0");
    Dom.text(
      Dom.query("[data-metric-sales]"),
      Dom.formatCurrencyPhp(summary?.completed_sales_total ?? 0),
      "PHP 0.00"
    );

    const recentOrdersBody = Dom.query("[data-overview-recent-orders]");
    if (recentOrdersBody) {
      recentOrdersBody.innerHTML = (recentOrders || [])
        .map(
          (item) => `
            <tr>
              <td>${item.order_number || "-"}</td>
              <td>${item.customer_name || "Walk-in"}</td>
              <td>${item.status || "-"}</td>
              <td>${Dom.formatCurrencyPhp(item.total_amount)}</td>
              <td>${Dom.formatDateTime(item.created_at)}</td>
            </tr>
          `
        )
        .join("");
    }

    const recentResBody = Dom.query("[data-overview-recent-reservations]");
    if (recentResBody) {
      recentResBody.innerHTML = (recentReservations || [])
        .map(
          (item) => `
            <tr>
              <td>${item.guest_name || "-"}</td>
              <td>${item.party_size || "-"}</td>
              <td>${item.status || "-"}</td>
              <td>${Dom.formatDateTime(item.reservation_datetime)}</td>
            </tr>
          `
        )
        .join("");
    }

    const recentMsgsBody = Dom.query("[data-overview-recent-messages]");
    if (recentMsgsBody) {
      recentMsgsBody.innerHTML = (recentMessages || [])
        .map(
          (item) => `
            <tr>
              <td>${item.full_name || "-"}</td>
              <td>${item.subject || "-"}</td>
              <td>${item.status || "-"}</td>
              <td>${Dom.formatDateTime(item.created_at)}</td>
            </tr>
          `
        )
        .join("");
    }
  }

  async #loadCompanyProfile() {
    const profile = await this.adminApi.getCompanyProfile();
    const form = Dom.query("[data-company-form]");
    if (!(form instanceof HTMLFormElement) || !profile) {
      return;
    }

    form.business_name.value = profile.business_name || "";
    form.mission.value = profile.mission || "";
    form.vision.value = profile.vision || "";
    form.about_text.value = profile.about_text || "";
    form.phone.value = profile.phone || "";
    form.email.value = profile.email || "";
    form.address_line.value = profile.address_line || "";
    form.google_map_embed_url.value = profile.google_map_embed_url || "";
    const openingHoursValue =
      typeof profile.opening_hours_json === "string"
        ? profile.opening_hours_json
        : JSON.stringify(profile.opening_hours_json || {}, null, 2);
    form.opening_hours_json.value = openingHoursValue;
  }

  async #loadServices() {
    const services = await this.adminApi.listServices();
    this.state.services = services || [];
    const body = Dom.query("[data-services-table-body]");
    if (!body) {
      return;
    }

    body.innerHTML = this.state.services
      .map(
        (item) => `
          <tr>
            <td>${item.id}</td>
            <td>${item.title || "-"}</td>
            <td>${item.icon || "-"}</td>
            <td>${Number(item.is_active) ? "Active" : "Inactive"}</td>
            <td>${item.display_order ?? 0}</td>
            <td>
              <div class="inline-actions">
                <button class="btn btn-secondary" type="button" data-service-action="edit" data-service-id="${item.id}">Edit</button>
                <button class="btn btn-subtle" type="button" data-service-action="delete" data-service-id="${item.id}">Delete</button>
              </div>
            </td>
          </tr>
        `
      )
      .join("");
  }

  async #loadMenuData() {
    const [categories, items] = await Promise.all([this.adminApi.listMenuCategories(), this.adminApi.listMenuItems()]);
    this.state.categories = categories || [];
    this.state.menuItems = items || [];

    const categorySelect = Dom.query("[data-menu-category-select]");
    if (categorySelect instanceof HTMLSelectElement) {
      categorySelect.innerHTML = this.state.categories
        .map((category) => `<option value="${category.id}">${category.name}</option>`)
        .join("");
    }

    const body = Dom.query("[data-menu-items-table-body]");
    if (body) {
      body.innerHTML = this.state.menuItems
        .map(
          (item) => `
            <tr>
              <td>${item.id}</td>
              <td>${item.name || "-"}</td>
              <td>${item.category_name || item.category_id || "-"}</td>
              <td>${Dom.formatCurrencyPhp(item.price)}</td>
              <td>${item.is_available ? "Available" : "Unavailable"}</td>
              <td>${item.prep_minutes ?? "-"}</td>
            </tr>
          `
        )
        .join("");
    }

    const categoryList = Dom.query("[data-menu-category-list]");
    if (categoryList) {
      categoryList.innerHTML = this.state.categories
        .map((item) => `<div class="pill pill--neutral">${item.name} (order ${item.display_order ?? 0})</div>`)
        .join("");
    }
  }

  async #loadReservations() {
    this.state.reservations = (await this.adminApi.listReservations()) || [];
    const body = Dom.query("[data-reservations-table-body]");
    if (!body) {
      return;
    }

    const statuses = ["pending", "confirmed", "seated", "completed", "cancelled"];
    body.innerHTML = this.state.reservations
      .slice(0, 30)
      .map(
        (item) => `
          <tr>
            <td>${item.id}</td>
            <td>${item.guest_name || "-"}</td>
            <td>${item.party_size || "-"}</td>
            <td>${Dom.formatDateTime(item.reservation_datetime)}</td>
            <td class="status-cell">
              <select data-res-status="${item.id}">
                ${statuses
                  .map(
                    (status) =>
                      `<option value="${status}" ${item.status === status ? "selected" : ""}>${Dom.toTitle(status)}</option>`
                  )
                  .join("")}
              </select>
            </td>
            <td>
              <button class="btn btn-secondary" type="button" data-res-action="update" data-res-id="${item.id}">Save</button>
            </td>
          </tr>
        `
      )
      .join("");
  }

  async #loadOrders() {
    this.state.orders = (await this.adminApi.listOrders()) || [];
    const body = Dom.query("[data-orders-table-body]");
    if (!body) {
      return;
    }

    const statuses = ["pending", "preparing", "ready", "served", "completed", "cancelled"];
    body.innerHTML = this.state.orders
      .slice(0, 30)
      .map(
        (item) => `
          <tr>
            <td>${item.id}</td>
            <td>${item.order_number || "-"}</td>
            <td>${item.customer_name || "Walk-in"}</td>
            <td>${Dom.formatCurrencyPhp(item.total_amount)}</td>
            <td class="status-cell">
              <select data-order-status="${item.id}">
                ${statuses
                  .map(
                    (status) =>
                      `<option value="${status}" ${item.status === status ? "selected" : ""}>${Dom.toTitle(status)}</option>`
                  )
                  .join("")}
              </select>
            </td>
            <td>
              <button class="btn btn-secondary" type="button" data-order-action="update" data-order-id="${item.id}">Save</button>
            </td>
          </tr>
        `
      )
      .join("");
  }

  async #loadContactMessages() {
    this.state.contactMessages = (await this.adminApi.listContactMessages()) || [];
    const body = Dom.query("[data-contact-table-body]");
    if (!body) {
      return;
    }

    const statuses = ["new", "read", "closed"];
    body.innerHTML = this.state.contactMessages
      .slice(0, 30)
      .map(
        (item) => `
          <tr>
            <td>${item.id}</td>
            <td>${item.full_name || "-"}</td>
            <td>${item.email || "-"}</td>
            <td>${item.subject || "-"}</td>
            <td class="status-cell">
              <select data-msg-status="${item.id}">
                ${statuses
                  .map(
                    (status) =>
                      `<option value="${status}" ${item.status === status ? "selected" : ""}>${Dom.toTitle(status)}</option>`
                  )
                  .join("")}
              </select>
            </td>
            <td>
              <button class="btn btn-secondary" type="button" data-msg-action="update" data-msg-id="${item.id}">Save</button>
            </td>
          </tr>
        `
      )
      .join("");
  }

  #applyAdminIdentity(admin) {
    const fullName = admin?.full_name || "Admin";
    const email = admin?.email || "Unknown";
    Dom.text(Dom.query("[data-admin-name]"), fullName, "Admin");
    Dom.text(Dom.query("[data-admin-email]"), email, "Unknown");
  }

  #showLogin() {
    Dom.query("[data-auth-login]")?.classList.add("is-active");
    Dom.query("[data-auth-app]")?.classList.remove("is-active");
    this.authStore.clear();
  }

  #showDashboard() {
    Dom.query("[data-auth-login]")?.classList.remove("is-active");
    Dom.query("[data-auth-app]")?.classList.add("is-active");
  }

  #activateSection(section) {
    for (const node of Dom.queryAll("[data-admin-section]")) {
      if (node.dataset.adminSection === section) {
        node.classList.add("is-active");
      } else {
        node.classList.remove("is-active");
      }
    }
  }
}
