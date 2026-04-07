export class AppConfig {
  static DEFAULT_API_BASE_URL = "http://localhost/restaurant/backend/public/api/v1";

  static API_BASE_STORAGE_KEY = "restaurant_api_base_url";

  static getApiBaseUrl() {
    const overridden = window.localStorage.getItem(AppConfig.API_BASE_STORAGE_KEY);
    if (overridden && overridden.trim().length > 0) {
      return overridden.replace(/\/+$/, "");
    }

    return AppConfig.DEFAULT_API_BASE_URL;
  }

  static setApiBaseUrl(value) {
    const sanitized = (value || "").trim().replace(/\/+$/, "");
    if (!sanitized) {
      window.localStorage.removeItem(AppConfig.API_BASE_STORAGE_KEY);
      return;
    }

    window.localStorage.setItem(AppConfig.API_BASE_STORAGE_KEY, sanitized);
  }
}
