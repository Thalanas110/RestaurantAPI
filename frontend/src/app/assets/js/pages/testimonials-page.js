import { BasePublicPage } from "../shared/base-public-page.js";

export class TestimonialsPage extends BasePublicPage {
  async onReady() {
    const target = document.querySelector("[data-testimonial-list]");
    if (!target) {
      return;
    }

    const testimonials = await this.publicApi.getTestimonials(true);
    if (!Array.isArray(testimonials) || testimonials.length === 0) {
      target.innerHTML = `<div class="empty-state">No testimonials available yet.</div>`;
      return;
    }

    target.innerHTML = testimonials
      .map((item) => {
        const rating = Math.max(1, Math.min(5, Number(item.rating) || 0));
        return `
          <article class="listing-card card">
            <div class="listing-card__top">
              <p class="kicker">Customer story</p>
              <h3>${item.customer_name || "Anonymous"}</h3>
            </div>
            <div class="listing-card__body">
              <div class="rating">${"★".repeat(rating)}</div>
              <p>${item.message || "No message."}</p>
              <span class="text-muted">${item.customer_title || "Customer"}</span>
            </div>
          </article>
        `;
      })
      .join("");
  }
}
