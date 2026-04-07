export class Dom {
  static query(selector, root = document) {
    return root.querySelector(selector);
  }

  static queryAll(selector, root = document) {
    return Array.from(root.querySelectorAll(selector));
  }

  static clear(element) {
    if (!element) {
      return;
    }
    element.replaceChildren();
  }

  static text(element, value, fallback = "N/A") {
    if (!element) {
      return;
    }
    element.textContent = value === null || value === undefined || value === "" ? fallback : String(value);
  }

  static formatCurrencyPhp(value) {
    const number = Number(value);
    if (!Number.isFinite(number)) {
      return "PHP 0.00";
    }
    return new Intl.NumberFormat("en-PH", {
      style: "currency",
      currency: "PHP",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(number);
  }

  static formatDateTime(value) {
    if (!value) {
      return "N/A";
    }

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return String(value);
    }

    return new Intl.DateTimeFormat("en-PH", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(date);
  }

  static formatDate(value) {
    if (!value) {
      return "N/A";
    }

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return String(value);
    }

    return new Intl.DateTimeFormat("en-PH", { dateStyle: "medium" }).format(date);
  }

  static toTitle(value) {
    if (!value) {
      return "";
    }
    return String(value)
      .replace(/[_-]+/g, " ")
      .replace(/\b\w/g, (match) => match.toUpperCase());
  }
}
