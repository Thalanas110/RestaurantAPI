import { Dom } from "../core/dom.js";

export class SiteShell {
  constructor(publicApiService) {
    this.publicApi = publicApiService;
  }

  async hydrate() {
    this.#setCurrentYear();
    this.#markActivePage();

    const [profile, socialLinks] = await Promise.all([
      this.publicApi.getCompanyProfile().catch(() => null),
      this.publicApi.getSocialLinks(true).catch(() => []),
    ]);

    if (profile) {
      this.#bindProfile(profile);
    }
    this.#bindSocialLinks(socialLinks || []);
  }

  #setCurrentYear() {
    for (const target of Dom.queryAll("[data-current-year]")) {
      target.textContent = String(new Date().getFullYear());
    }
  }

  #markActivePage() {
    const pageName = document.body.dataset.page || "";
    for (const item of Dom.queryAll("[data-nav-page]")) {
      if (item.dataset.navPage === pageName) {
        item.setAttribute("aria-current", "page");
      } else {
        item.removeAttribute("aria-current");
      }
    }
  }

  #bindProfile(profile) {
    for (const target of Dom.queryAll("[data-business-name]")) {
      target.textContent = profile.business_name || "Restaurant";
    }

    for (const target of Dom.queryAll("[data-business-phone]")) {
      target.textContent = profile.phone || "N/A";
    }

    for (const target of Dom.queryAll("[data-business-email]")) {
      target.textContent = profile.email || "N/A";
      if (target.tagName === "A") {
        target.setAttribute("href", `mailto:${profile.email || ""}`);
      }
    }

    for (const target of Dom.queryAll("[data-business-address]")) {
      target.textContent = profile.address_line || "N/A";
    }

    for (const target of Dom.queryAll("[data-mission]")) {
      target.textContent = profile.mission || "Mission not available.";
    }

    for (const target of Dom.queryAll("[data-vision]")) {
      target.textContent = profile.vision || "Vision not available.";
    }

    for (const target of Dom.queryAll("[data-about-text]")) {
      target.textContent = profile.about_text || "About details not available.";
    }

    const mapFrame = Dom.query("[data-google-map]");
    if (mapFrame && profile.google_map_embed_url) {
      mapFrame.innerHTML = `
        <iframe
          src="${profile.google_map_embed_url}"
          width="100%"
          height="260"
          style="border:0"
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
          title="Business location map">
        </iframe>
      `;
    }

    const openingHoursTarget = Dom.query("[data-opening-hours]");
    if (openingHoursTarget) {
      const source = profile.opening_hours_json;
      let parsed = null;
      if (typeof source === "string") {
        try {
          parsed = JSON.parse(source);
        } catch {
          parsed = null;
        }
      } else if (source && typeof source === "object") {
        parsed = source;
      }

      if (parsed) {
        openingHoursTarget.innerHTML = Object.entries(parsed)
          .map(([day, hours]) => `<div>${Dom.toTitle(day)}: ${hours}</div>`)
          .join("");
      }
    }
  }

  #bindSocialLinks(links) {
    for (const container of Dom.queryAll("[data-social-links]")) {
      container.replaceChildren();

      if (!Array.isArray(links) || links.length === 0) {
        const span = document.createElement("span");
        span.className = "text-muted";
        span.textContent = "No social links yet.";
        container.appendChild(span);
        continue;
      }

      for (const link of links) {
        const anchor = document.createElement("a");
        anchor.href = link.url || "#";
        anchor.target = "_blank";
        anchor.rel = "noopener noreferrer";
        anchor.textContent = link.platform || "link";
        container.appendChild(anchor);
      }
    }
  }
}
