// Plain-JS validation for the Contact Message entity (PRODUCT.md section 4.3).
// No React, no DOM, no jQuery, no imports — pure functions only, per
// ARCHITECTURE.md section 3 ("Logic modules are plain JavaScript") and
// design.md Component Decision 2.

/** Minimum character length for the `name` field. See design.md Component Decision 2. */
const NAME_MIN_LENGTH = 2

/** Minimum character length for the `message` field. See design.md Component Decision 2. */
const MESSAGE_MIN_LENGTH = 10

/**
 * @param {string} value
 * @returns {boolean} True when the trimmed value has at least one character.
 */
function isNonEmpty(value) {
  return value.trim().length > 0
}

/**
 * @param {string} value
 * @returns {boolean} True when the trimmed value matches a simple email shape.
 */
function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

/**
 * @param {string} value
 * @param {number} min
 * @returns {boolean} True when the trimmed value has at least `min` characters.
 */
function hasMinLength(value, min) {
  return value.trim().length >= min
}

/**
 * Computes the single error for one field, or `null` when valid. Ordered
 * required → format/length: the first failing rule wins so each field shows
 * exactly one message at a time (design.md Component Decision 2). Returns an
 * i18next key + interpolation params rather than a literal string — this
 * module stays a pure, import-free logic file (ARCHITECTURE.md section 3);
 * the UI layer resolves the key via `t()` at render time, so switching
 * language re-translates an already-shown error too.
 *
 * @param {"name" | "email" | "message"} field
 * @param {string} value
 * @returns {{ key: string, params?: object } | null}
 */
function validateField(field, value) {
  if (field === "name") {
    if (!isNonEmpty(value)) return { key: "contact.validation.nameRequired" }
    if (!hasMinLength(value, NAME_MIN_LENGTH))
      return { key: "contact.validation.nameMinLength", params: { min: NAME_MIN_LENGTH } }
    return null
  }

  if (field === "email") {
    if (!isNonEmpty(value)) return { key: "contact.validation.emailRequired" }
    if (!isValidEmail(value)) return { key: "contact.validation.emailInvalid" }
    return null
  }

  if (field === "message") {
    if (!isNonEmpty(value)) return { key: "contact.validation.messageRequired" }
    if (!hasMinLength(value, MESSAGE_MIN_LENGTH))
      return { key: "contact.validation.messageMinLength", params: { min: MESSAGE_MIN_LENGTH } }
    return null
  }

  return null
}

/**
 * Validates the whole Contact Message form.
 *
 * @param {{ name: string, email: string, message: string }} values
 * @returns {{ name?: object, email?: object, message?: object }} Only keys with an error
 *   (each an i18next `{ key, params? }` pair — see `validateField`).
 */
function validateForm(values) {
  const errors = {}

  for (const field of ["name", "email", "message"]) {
    const message = validateField(field, values[field])
    if (message) {
      errors[field] = message
    }
  }

  return errors
}

/**
 * @param {{ name?: string, email?: string, message?: string }} errors
 * @returns {boolean} True when the form has no field errors.
 */
function isFormValid(errors) {
  return Object.keys(errors).length === 0
}

export {
  NAME_MIN_LENGTH,
  MESSAGE_MIN_LENGTH,
  isNonEmpty,
  isValidEmail,
  hasMinLength,
  validateField,
  validateForm,
  isFormValid,
}
