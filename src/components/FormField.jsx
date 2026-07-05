import { cloneElement, createContext, isValidElement, useContext, useId } from "react"

import { cn } from "@/lib/utils"

function joinIds(...ids) {
  return ids.filter(Boolean).join(" ") || undefined
}

const FormFieldContext = createContext(null)

function useFormFieldContext(subcomponentName) {
  const context = useContext(FormFieldContext)
  if (!context) {
    throw new Error(`${subcomponentName} must be rendered inside <FormField>`)
  }
  return context
}

/**
 * Generic form-field wrapper. A compound component: the root only computes
 * and shares field-identity state (`fieldId`, `messageId`, `error`, `hint`,
 * `required`) through an internal Context; `.Label`, `.Control`, and
 * `.Message` are independent slots that read it, instead of the root
 * generating a fixed label+control+message layout and cloning the control
 * itself. Owns no validation rules — `error` is a plain string the
 * consuming feature computes and passes in.
 *
 * @param {object} props
 * @param {string} [props.htmlFor] - Falls back to a generated id when omitted.
 * @param {string} [props.error]
 * @param {boolean} [props.required]
 * @param {string} [props.hint]
 * @param {string} [props.className]
 * @param {import('react').ReactNode} props.children
 */
function FormField({ htmlFor, error, required = false, hint, className, children }) {
  const generatedId = useId()
  const fieldId = htmlFor ?? generatedId
  const messageId = `${fieldId}-message`

  const contextValue = { fieldId, messageId, error, hint, required }

  return (
    <FormFieldContext.Provider value={contextValue}>
      <div data-slot="form-field" className={cn("flex flex-col gap-1.5", className)}>
        {children}
      </div>
    </FormFieldContext.Provider>
  );
}

function FormFieldLabel({ children }) {
  const { fieldId, required } = useFormFieldContext("FormField.Label")

  return (
    <label htmlFor={fieldId} className="text-sm font-medium text-foreground">
      {children}
      {required && <span className="ml-0.5 text-destructive">*</span>}
    </label>
  );
}

/**
 * Clones its single child (the field control — `Input`/`Textarea`/`Select`),
 * wiring `id`, `aria-invalid`, `aria-describedby`, and `required` from the
 * shared field state so the control itself never has to know its own field
 * id or message id.
 */
function FormFieldControl({ children }) {
  const { fieldId, messageId, error, hint, required } = useFormFieldContext("FormField.Control")
  const hasMessage = Boolean(error || hint)

  if (!isValidElement(children)) {
    return children;
  }

  return cloneElement(children, {
    id: children.props.id ?? fieldId,
    "aria-invalid": Boolean(error) || children.props["aria-invalid"],
    "aria-describedby": hasMessage
      ? joinIds(children.props["aria-describedby"], messageId)
      : children.props["aria-describedby"],
    required: children.props.required ?? required,
  });
}

function FormFieldMessage() {
  const { messageId, error, hint } = useFormFieldContext("FormField.Message")
  const hasMessage = Boolean(error || hint)

  if (!hasMessage) return null;

  return (
    <p
      id={messageId}
      className={cn("text-sm", error ? "text-destructive" : "text-muted-foreground")}>
      {error || hint}
    </p>
  );
}

FormField.Label = FormFieldLabel
FormField.Control = FormFieldControl
FormField.Message = FormFieldMessage

export { FormField }
