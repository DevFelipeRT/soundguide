import { useState } from "react"
import { useTranslation } from "react-i18next"

import { FormField } from "@/components/FormField"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"
import { useFeedback } from "@/components/feedback/useFeedback"

import { validateField, validateForm, isFormValid } from "@/app/contact/lib/validation"

const FIELD_ORDER = ["name", "email", "message"]

const INITIAL_VALUES = { name: "", email: "", message: "" }
const INITIAL_TOUCHED = { name: false, email: false, message: false }

/**
 * Presentational Contact Message form (design.md Component Decisions 3 and 4).
 * Owns all form state and every show/hide decision via React; jQuery plays no
 * part here — it only reacts, in `Contact.jsx`, to the `onSubmitResult`
 * outcome this component reports. `formRef`, the per-field refs, and
 * `successRef` are DOM handles created and owned by the integration layer;
 * this component only attaches them directly (`ref={xRef}`), the same
 * pattern for every field — no ref's `.current` is written by hand here.
 *
 * @param {object} props
 * @param {import('react').Ref<HTMLFormElement>} props.formRef
 * @param {import('react').Ref<HTMLInputElement>} props.nameRef
 * @param {import('react').Ref<HTMLInputElement>} props.emailRef
 * @param {import('react').Ref<HTMLTextAreaElement>} props.messageRef
 * @param {import('react').Ref<HTMLDivElement>} props.successRef
 * @param {(result: { status: "invalid" | "success", firstErrorField?: string }) => void} props.onSubmitResult
 */
function ContactForm({ formRef, nameRef, emailRef, messageRef, successRef, onSubmitResult }) {
  const { t } = useTranslation()
  const [values, setValues] = useState(INITIAL_VALUES)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState(INITIAL_TOUCHED)
  const [submitStatus, setSubmitStatus] = useState("idle")
  const { notify } = useFeedback()

  function handleChange(field, value) {
    setValues((current) => ({ ...current, [field]: value }))

    if (touched[field] || submitStatus !== "idle") {
      const message = validateField(field, value)
      setErrors((current) => {
        const next = { ...current }
        if (message) {
          next[field] = message
        } else {
          delete next[field]
        }
        return next
      })
    }
  }

  function handleBlur(field) {
    setTouched((current) => ({ ...current, [field]: true }))
    const message = validateField(field, values[field])
    setErrors((current) => {
      const next = { ...current }
      if (message) {
        next[field] = message
      } else {
        delete next[field]
      }
      return next
    })
  }

  function handleSubmit(event) {
    event.preventDefault()

    const nextErrors = validateForm(values)
    setErrors(nextErrors)
    setTouched({ name: true, email: true, message: true })

    if (!isFormValid(nextErrors)) {
      setSubmitStatus("invalid")
      const firstErrorField = FIELD_ORDER.find((field) => nextErrors[field])
      onSubmitResult({ status: "invalid", firstErrorField })
      return
    }

    setSubmitStatus("success")
    notify({ variant: "success", message: t("contact.toastSuccess") })
    onSubmitResult({ status: "success" })
  }

  function resolveError(error) {
    return error ? t(error.key, error.params) : undefined
  }

  return (
    <form ref={formRef} noValidate onSubmit={handleSubmit} className="flex flex-col gap-5">
      <FormField htmlFor="contact-name" required error={resolveError(errors.name)}>
        <FormField.Label>{t("contact.nameLabel")}</FormField.Label>
        <FormField.Control>
          <Input
            ref={nameRef}
            id="contact-name"
            name="name"
            autoComplete="name"
            value={values.name}
            onChange={(event) => handleChange("name", event.target.value)}
            onBlur={() => handleBlur("name")} />
        </FormField.Control>
        <FormField.Message />
      </FormField>

      <FormField htmlFor="contact-email" required error={resolveError(errors.email)}>
        <FormField.Label>{t("contact.emailLabel")}</FormField.Label>
        <FormField.Control>
          <Input
            ref={emailRef}
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => handleChange("email", event.target.value)}
            onBlur={() => handleBlur("email")} />
        </FormField.Control>
        <FormField.Message />
      </FormField>

      <FormField htmlFor="contact-message" required error={resolveError(errors.message)}>
        <FormField.Label>{t("contact.messageLabel")}</FormField.Label>
        <FormField.Control>
          <Textarea
            ref={messageRef}
            id="contact-message"
            name="message"
            rows={5}
            value={values.message}
            onChange={(event) => handleChange("message", event.target.value)}
            onBlur={() => handleBlur("message")} />
        </FormField.Control>
        <FormField.Message />
      </FormField>

      <Button type="submit" className="self-start">
        {t("contact.sendButton")}
      </Button>

      <div ref={successRef} role="status" aria-live="polite">
        {submitStatus === "success" && (
          <Alert variant="success">
            <AlertTitle>{t("contact.successTitle")}</AlertTitle>
            <AlertDescription>{t("contact.successDescription")}</AlertDescription>
          </Alert>
        )}
      </div>
    </form>
  );
}

export { ContactForm }
