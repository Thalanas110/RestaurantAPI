import { BasePublicPage } from "../shared/base-public-page.js";

export class ServicesPage extends BasePublicPage {
  async onReady() {
    const target = document.querySelector("[data-services-list]");
    if (!target) {
      return;
    }

    const services = await this.publicApi.getServices(true);
    if (!Array.isArray(services) || services.length === 0) {
      target.innerHTML = `<div class="empty-state">No services available yet.</div>`;
      return;
    }

    target.innerHTML = services
      .map((service) => {
        const icon = String(service.icon || service.title || "S")
          .trim()
          .slice(0, 1)
          .toUpperCase();
        return `
          <article class="feature-card card">
            <div class="feature-card__icon">${icon}</div>
            <h3>${service.title || "Service"}</h3>
            <p>${service.description || "Description unavailable."}</p>
          </article>
        `;
      })
      .join("");
  }
}
