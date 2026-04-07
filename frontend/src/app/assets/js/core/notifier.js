export class Notifier {
  constructor(container = null) {
    this.container = container || this.#ensureContainer();
  }

  success(message) {
    this.#push("success", message);
  }

  error(message) {
    this.#push("error", message);
  }

  #push(kind, message) {
    const toast = document.createElement("div");
    toast.className = `toast toast--${kind}`;
    toast.innerHTML = `
      <span>${message}</span>
      <button type="button" class="toast__dismiss" aria-label="Dismiss">×</button>
    `;

    const dismissButton = toast.querySelector(".toast__dismiss");
    dismissButton?.addEventListener("click", () => {
      toast.remove();
    });

    this.container.appendChild(toast);
    window.setTimeout(() => toast.remove(), 4400);
  }

  #ensureContainer() {
    const existing = document.querySelector(".toast-stack");
    if (existing) {
      return existing;
    }

    const created = document.createElement("div");
    created.className = "toast-stack";
    document.body.appendChild(created);
    return created;
  }
}
