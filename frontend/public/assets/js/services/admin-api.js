export class AdminApiService {
  constructor(apiClient, authStore) {
    this.api = apiClient;
    this.auth = authStore;
  }

  get token() {
    return this.auth.getToken();
  }

  async login(email, password) {
    const response = await this.api.post("/admin/auth/login", { email, password });
    const token = response.data?.access_token || null;
    const admin = response.data?.admin || null;
    this.auth.setToken(token);
    this.auth.setAdmin(admin);
    return response.data;
  }

  async me() {
    const response = await this.api.get("/admin/auth/me", {
      authToken: this.#requiredToken(),
    });
    const admin = response.data || null;
    this.auth.setAdmin(admin);
    return admin;
  }

  async logout() {
    const currentToken = this.token;
    if (currentToken) {
      await this.api.post("/admin/auth/logout", {}, { authToken: currentToken }).catch(() => null);
    }
    this.auth.clear();
  }

  async getDashboardSummary() {
    return (
      await this.api.get("/admin/dashboard/summary", {
        authToken: this.#requiredToken(),
      })
    ).data;
  }

  async getRecentOrders(limit = 8) {
    return (
      await this.api.get("/admin/dashboard/recent-orders", {
        authToken: this.#requiredToken(),
        query: { limit },
      })
    ).data;
  }

  async getRecentReservations(limit = 8) {
    return (
      await this.api.get("/admin/dashboard/recent-reservations", {
        authToken: this.#requiredToken(),
        query: { limit },
      })
    ).data;
  }

  async getRecentContactMessages(limit = 8) {
    return (
      await this.api.get("/admin/dashboard/recent-contact-messages", {
        authToken: this.#requiredToken(),
        query: { limit },
      })
    ).data;
  }

  async getCompanyProfile() {
    return (await this.api.get("/company-profile")).data;
  }

  async upsertCompanyProfile(payload) {
    return (await this.api.put("/company-profile", payload)).data;
  }

  async listServices() {
    return (await this.api.get("/services", { query: { only_active: "false" } })).data;
  }

  async createService(payload) {
    return (await this.api.post("/services", payload)).data;
  }

  async updateService(id, payload) {
    return (await this.api.put(`/services/${id}`, payload)).data;
  }

  async deleteService(id) {
    await this.api.delete(`/services/${id}`);
  }

  async listMenuCategories() {
    return (await this.api.get("/menu-categories", { query: { only_active: "false" } })).data;
  }

  async createMenuCategory(payload) {
    return (await this.api.post("/menu-categories", payload)).data;
  }

  async listMenuItems() {
    return (await this.api.get("/menu-items", { query: { only_available: "false" } })).data;
  }

  async createMenuItem(payload) {
    return (await this.api.post("/menu-items", payload)).data;
  }

  async listReservations() {
    return (await this.api.get("/reservations")).data;
  }

  async updateReservationStatus(id, status, tableId = null) {
    return (await this.api.patch(`/reservations/${id}/status`, { status, table_id: tableId })).data;
  }

  async listOrders() {
    return (await this.api.get("/orders")).data;
  }

  async updateOrderStatus(id, status) {
    return (await this.api.patch(`/orders/${id}/status`, { status })).data;
  }

  async listContactMessages() {
    return (await this.api.get("/contact-messages")).data;
  }

  async updateContactMessageStatus(id, status) {
    return (await this.api.patch(`/contact-messages/${id}/status`, { status })).data;
  }

  #requiredToken() {
    const token = this.token;
    if (!token) {
      throw new Error("Admin token is missing. Please login first.");
    }
    return token;
  }
}
