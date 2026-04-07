import { Dom } from "../core/dom.js";
import { Validator } from "../core/validator.js";
import { BasePublicPage } from "../shared/base-public-page.js";

export class HomePage extends BasePublicPage {
  async onReady() {
    await Promise.all([
      this.#renderHeroMeta(),
      this.#renderServicesPreview(),
      this.#renderTestimonialsPreview(),
      this.#renderMenuPreview(),
    ]);

    this.#bindReservationForm();
  }

  async #renderHeroMeta() {
    const profile = await this.publicApi.getCompanyProfile();
    Dom.text(Dom.query("[data-hero-about]"), profile.about_text, "Details coming soon.");
    Dom.text(Dom.query("[data-hero-phone]"), profile.phone, "N/A");
    Dom.text(Dom.query("[data-hero-address]"), profile.address_line, "N/A");
  }

  async #renderServicesPreview() {
    const listNode = Dom.query("[data-services-preview]");
    if (!listNode) {
      return;
    }

    const services = await this.publicApi.getServices(true);
    if (!Array.isArray(services) || services.length === 0) {
      listNode.innerHTML = `<div class="empty-state">No services available yet.</div>`;
      return;
    }

    listNode.innerHTML = services.slice(0, 3).map((service) => this.#serviceCard(service)).join("");
  }

  async #renderTestimonialsPreview() {
    const listNode = Dom.query("[data-testimonials-preview]");
    if (!listNode) {
      return;
    }

    const testimonials = await this.publicApi.getTestimonials(true);
    if (!Array.isArray(testimonials) || testimonials.length === 0) {
      listNode.innerHTML = `<div class="empty-state">Testimonials will appear here soon.</div>`;
      return;
    }

    listNode.innerHTML = testimonials.slice(0, 3).map((row) => this.#testimonialCard(row)).join("");
  }

  async #renderMenuPreview() {
    const listNode = Dom.query("[data-menu-preview]");
    if (!listNode) {
      return;
    }

    const menuItems = await this.publicApi.getMenuItems({ onlyAvailable: true });
    if (!Array.isArray(menuItems) || menuItems.length === 0) {
      listNode.innerHTML = `<div class="empty-state">Menu preview unavailable.</div>`;
      return;
    }

    listNode.innerHTML = menuItems.slice(0, 6).map((row) => this.#menuCard(row)).join("");
  }

  #bindReservationForm() {
    const form = Dom.query("[data-reservation-form]");
    if (!form) {
      return;
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const formData = new FormData(form);
      const payload = {
        guest_name: String(formData.get("guest_name") || "").trim(),
        guest_email: String(formData.get("guest_email") || "").trim(),
        guest_phone: String(formData.get("guest_phone") || "").trim(),
        party_size: Number(formData.get("party_size") || 0),
        reservation_datetime: String(formData.get("reservation_datetime") || "").trim(),
        special_request: String(formData.get("special_request") || "").trim() || null,
      };

      const validation = Validator.validate(payload, [
        { field: "guest_name", test: Validator.required, message: "Guest name is required." },
        { field: "guest_email", test: Validator.email, message: "Please provide a valid email." },
        { field: "guest_phone", test: Validator.required, message: "Phone number is required." },
        { field: "party_size", test: (value) => Number(value) >= 1, message: "Party size must be at least 1." },
        { field: "reservation_datetime", test: Validator.required, message: "Reservation date/time is required." },
      ]);

      const errorNode = Dom.query("[data-reservation-error]");
      if (!validation.valid) {
        const firstError = Object.values(validation.errors)[0];
        if (errorNode) {
          errorNode.textContent = firstError;
        }
        this.notifier.error(firstError);
        return;
      }

      if (errorNode) {
        errorNode.textContent = "";
      }

      const submitButton = form.querySelector("button[type='submit']");
      submitButton?.setAttribute("disabled", "disabled");

      try {
        await this.publicApi.createReservation(payload);
        form.reset();
        this.notifier.success("Reservation request submitted.");
      } catch (error) {
        this.notifier.error(error.message || "Reservation failed.");
      } finally {
        submitButton?.removeAttribute("disabled");
      }
    });
  }

  #serviceCard(service) {
    const iconLabel = String(service.icon || service.title || "S")
      .trim()
      .slice(0, 1)
      .toUpperCase();

    return `
      <article class="feature-card card">
        <div class="feature-card__icon">${iconLabel}</div>
        <h3>${service.title || "Service"}</h3>
        <p>${service.description || "Description unavailable."}</p>
      </article>
    `;
  }

  #testimonialCard(item) {
    const stars = "★".repeat(Math.max(1, Math.min(5, Number(item.rating) || 0)));
    return `
      <article class="listing-card card">
        <div class="listing-card__top">
          <p class="kicker">Guest review</p>
          <h3>${item.customer_name || "Anonymous Guest"}</h3>
        </div>
        <div class="listing-card__body">
          <div class="rating">${stars}</div>
          <p>${item.message || "No message."}</p>
          <div class="text-muted">${item.customer_title || "Valued customer"}</div>
        </div>
      </article>
    `;
  }

  #menuCard(item) {
    return `
      <article class="menu-item">
        <h3>${item.name || "Menu item"}</h3>
        <p class="text-muted">${item.description || "No description."}</p>
        <div class="listing-meta">
          <span class="pill pill--neutral">${item.category_name || "General"}</span>
          <span class="pill pill--warn">${item.spice_level || "none"}</span>
        </div>
        <div class="menu-item__price">${Dom.formatCurrencyPhp(item.price)}</div>
      </article>
    `;
  }
}
