import { Dom } from "../core/dom.js";
import { Validator } from "../core/validator.js";
import { BasePublicPage } from "../shared/base-public-page.js";

export class ContactPage extends BasePublicPage {
  async onReady() {
    this.#bindContactForm();
  }

  #bindContactForm() {
    const form = Dom.query("[data-contact-form]");
    if (!form) {
      return;
    }

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const formData = new FormData(form);
      const payload = {
        full_name: String(formData.get("full_name") || "").trim(),
        email: String(formData.get("email") || "").trim(),
        phone: String(formData.get("phone") || "").trim() || null,
        subject: String(formData.get("subject") || "").trim(),
        message: String(formData.get("message") || "").trim(),
      };

      const validation = Validator.validate(payload, [
        { field: "full_name", test: Validator.required, message: "Full name is required." },
        { field: "email", test: Validator.email, message: "Valid email is required." },
        { field: "subject", test: Validator.required, message: "Subject is required." },
        {
          field: "message",
          test: (value) => Validator.minLength(value, 8),
          message: "Message should be at least 8 characters.",
        },
      ]);

      if (!validation.valid) {
        const firstError = Object.values(validation.errors)[0];
        this.notifier.error(firstError);
        return;
      }

      const button = form.querySelector("button[type='submit']");
      button?.setAttribute("disabled", "disabled");

      try {
        await this.publicApi.createContactMessage(payload);
        form.reset();
        this.notifier.success("Message sent successfully.");
      } catch (error) {
        this.notifier.error(error.message || "Unable to send contact message.");
      } finally {
        button?.removeAttribute("disabled");
      }
    });
  }
}
