export class PublicApiService {
  constructor(apiClient, cacheStore) {
    this.api = apiClient;
    this.cache = cacheStore;
    this.shortTtl = 1000 * 30;
  }

  async getCompanyProfile() {
    const key = "company-profile";
    const cached = this.cache.get(key);
    if (cached) {
      return cached;
    }

    const response = await this.api.get("/company-profile");
    this.cache.set(key, response.data, this.shortTtl);
    return response.data;
  }

  async getSocialLinks(onlyActive = true) {
    const key = `social-links-${onlyActive ? "active" : "all"}`;
    const cached = this.cache.get(key);
    if (cached) {
      return cached;
    }

    const response = await this.api.get("/social-links", {
      query: { only_active: onlyActive ? "true" : "false" },
    });

    this.cache.set(key, response.data, this.shortTtl);
    return response.data;
  }

  async getServices(onlyActive = true) {
    const response = await this.api.get("/services", {
      query: { only_active: onlyActive ? "true" : "false" },
    });
    return response.data;
  }

  async getTeamMembers(onlyActive = true) {
    const response = await this.api.get("/team-members", {
      query: { only_active: onlyActive ? "true" : "false" },
    });
    return response.data;
  }

  async getTestimonials(onlyApproved = true) {
    const response = await this.api.get("/testimonials", {
      query: { only_approved: onlyApproved ? "true" : "false" },
    });
    return response.data;
  }

  async getMenuCategories(onlyActive = true) {
    const response = await this.api.get("/menu-categories", {
      query: { only_active: onlyActive ? "true" : "false" },
    });
    return response.data;
  }

  async getMenuItems({ categoryId = null, onlyAvailable = true } = {}) {
    const response = await this.api.get("/menu-items", {
      query: {
        category_id: categoryId,
        only_available: onlyAvailable ? "true" : "false",
      },
    });
    return response.data;
  }

  async createReservation(payload) {
    const response = await this.api.post("/reservations", payload);
    return response.data;
  }

  async createContactMessage(payload) {
    const response = await this.api.post("/contact-messages", payload);
    return response.data;
  }

  async createOrder(payload) {
    const response = await this.api.post("/orders", payload);
    return response.data;
  }
}
