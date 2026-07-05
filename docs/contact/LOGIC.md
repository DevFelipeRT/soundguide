# Logic: Contact

## Data Access (simulated API)

None. The Contact Message entity (PRODUCT.md §4.3) is transient and client-only — no JSON file,
no `api.js`. `src/app/contact/lib/validation.js` imports nothing and exposes only pure
validation functions.

## Operations

### Required-field validation (`name`, `email`, `message`)
**Rule:** `isNonEmpty(value)` trims the value and requires at least one character; it is the
first check `validateField` runs for every field.
**Why:** PRODUCT.md §8.11 requires all three fields to be filled before a message can be
"sent" — even simulated, the empty case must not read as a successful submission.

### Email format validation (`email`)
**Rule:** `isValidEmail(value)` tests the trimmed value against
`/^[^\s@]+@[^\s@]+\.[^\s@]+$/` — it must contain a local part, an `@`, and a domain with a dot.
No separate minimum-length rule applies to `email`; the format check already implies a
non-trivial length.
**Why:** PRODUCT.md §8.11 requires email format validation. A simple, readable pattern is
enough for a client-only, non-authoritative form — the product never sends mail, so
RFC-5322-level strictness would only add complexity without a corresponding real-world payoff.

### Minimum-length validation (`name`, `message`)
**Rule:** `hasMinLength(value, min)` requires the trimmed value to reach `NAME_MIN_LENGTH = 2`
for `name` and `MESSAGE_MIN_LENGTH = 10` for `message`, checked only after the required check
passes.
**Why:** A one-character name is almost never real, and a 10-character floor on `message` keeps
out single-word submissions while staying short enough not to frustrate a legitimate brief
question (design.md Component Decision 2).

### Per-field and whole-form computation
**Rule:** `validateField(field, value)` returns the first failing message (required beats
format/length) or `null`; `validateForm(values)` runs it over all three fields and returns only
the keys that failed; `isFormValid(errors)` is `Object.keys(errors).length === 0`.
**Why:** Returning one message per field (not a list) keeps the UI simple — `FormField` renders
at most one error string per field, matching requirements.md's "a clear error under any field"
acceptance criterion.
