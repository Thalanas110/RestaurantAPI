import { ApiClient } from "./core/api-client.js";
import { CacheStore } from "./core/cache-store.js";
import { AppConfig } from "./core/config.js";
import { Notifier } from "./core/notifier.js";
import { AdminPage } from "./pages/admin-page.js";
import { AboutPage } from "./pages/about-page.js";
import { ContactPage } from "./pages/contact-page.js";
import { HomePage } from "./pages/home-page.js";
import { OrderPage } from "./pages/order-page.js";
import { ServicesPage } from "./pages/services-page.js";
import { TeamPage } from "./pages/team-page.js";
import { TestimonialsPage } from "./pages/testimonials-page.js";
import { AdminApiService } from "./services/admin-api.js";
import { AuthStore } from "./services/auth-store.js";
import { CartStore } from "./services/cart-store.js";
import { PublicApiService } from "./services/public-api.js";
import { SiteShell } from "./shared/site-shell.js";

const pageName = document.body.dataset.page || "";
const apiClient = new ApiClient(AppConfig.getApiBaseUrl());
const cacheStore = new CacheStore();
const notifier = new Notifier();
const publicApi = new PublicApiService(apiClient, cacheStore);
const siteShell = new SiteShell(publicApi);
const authStore = new AuthStore();
const adminApi = new AdminApiService(apiClient, authStore);
const cartStore = new CartStore();

const run = async () => {
  if (pageName === "home") {
    await new HomePage({ publicApi, notifier, siteShell }).init();
    return;
  }

  if (pageName === "about") {
    await new AboutPage({ publicApi, notifier, siteShell }).init();
    return;
  }

  if (pageName === "services") {
    await new ServicesPage({ publicApi, notifier, siteShell }).init();
    return;
  }

  if (pageName === "team") {
    await new TeamPage({ publicApi, notifier, siteShell }).init();
    return;
  }

  if (pageName === "testimonials") {
    await new TestimonialsPage({ publicApi, notifier, siteShell }).init();
    return;
  }

  if (pageName === "contact") {
    await new ContactPage({ publicApi, notifier, siteShell }).init();
    return;
  }

  if (pageName === "order") {
    await new OrderPage({ publicApi, notifier, siteShell, cartStore }).init();
    return;
  }

  if (pageName === "admin") {
    await new AdminPage({ adminApi, notifier, authStore }).init();
  }
};

run().catch((error) => {
  notifier.error(error.message || "Frontend initialization failed.");
});
