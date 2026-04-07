export class Validator {
  static required(value) {
    return value !== null && value !== undefined && String(value).trim().length > 0;
  }

  static email(value) {
    if (!Validator.required(value)) {
      return false;
    }

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim());
  }

  static minLength(value, minimum) {
    return String(value || "").trim().length >= minimum;
  }

  static validate(payload, schema) {
    const errors = {};

    for (const rule of schema) {
      const value = payload[rule.field];
      const valid = rule.test(value, payload);
      if (!valid) {
        errors[rule.field] = rule.message;
      }
    }

    return {
      valid: Object.keys(errors).length === 0,
      errors,
    };
  }
}
