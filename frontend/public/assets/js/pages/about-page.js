import { Dom } from "../core/dom.js";
import { BasePublicPage } from "../shared/base-public-page.js";

export class AboutPage extends BasePublicPage {
  async onReady() {
    const profile = await this.publicApi.getCompanyProfile();
    Dom.text(Dom.query("[data-about-long]"), profile.about_text, "About details unavailable.");
    this.#renderOpeningHours(profile.opening_hours_json);
  }

  #renderOpeningHours(source) {
    const target = Dom.query("[data-about-hours]");
    if (!target) {
      return;
    }

    let hours = null;
    if (typeof source === "string") {
      try {
        hours = JSON.parse(source);
      } catch {
        hours = null;
      }
    } else if (source && typeof source === "object") {
      hours = source;
    }

    if (!hours || !Object.keys(hours).length) {
      target.innerHTML = `<div class="empty-state">Opening hours unavailable.</div>`;
      return;
    }

    target.innerHTML = Object.entries(hours)
      .map(([day, value]) => `<div class="contact-item"><strong>${Dom.toTitle(day)}</strong><div>${value}</div></div>`)
      .join("");
  }
}
