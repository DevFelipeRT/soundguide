import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from "lucide-react"
import { useTranslation } from "react-i18next"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { cn } from "@/lib/utils"

const VARIANT_ICONS = {
  success: CheckCircle2,
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info,
}

/**
 * Presentational, state-free toast. Built on the `alert` primitive plus a
 * lucide icon per variant; renders exactly one toast and holds no queue
 * state — the queue lives in `FeedbackContext`/`FeedbackProvider`.
 *
 * @param {object} props
 * @param {"success" | "error" | "warning" | "info"} props.variant
 * @param {string} [props.title]
 * @param {string} props.message
 * @param {import('react').ReactNode} [props.icon] - Overrides the default per-variant icon.
 * @param {import('react').ReactNode} [props.action]
 * @param {() => void} [props.onDismiss]
 * @param {string} [props.className]
 */
function FeedbackMessage({ variant, title, message, icon, action, onDismiss, className }) {
  const { t } = useTranslation()
  const VariantIcon = VARIANT_ICONS[variant] ?? Info
  const alertVariant = variant === "error" ? "destructive" : variant

  return (
    <Alert
      variant={alertVariant}
      data-slot="feedback-message"
      className={cn("shadow-md", className)}>
      {icon ?? <VariantIcon />}
      <div className="col-start-2 flex flex-col gap-1">
        {title && <AlertTitle>{title}</AlertTitle>}
        <AlertDescription>{message}</AlertDescription>
        {action && <div className="mt-1">{action}</div>}
      </div>

      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label={t("common.dismissNotification")}
          className="absolute top-3 right-3 rounded-md p-1 text-muted-foreground opacity-70 outline-none transition-opacity hover:opacity-100 focus-visible:ring-3 focus-visible:ring-ring/50">
          <X className="size-4" />
        </button>
      )}
    </Alert>
  );
}

export { FeedbackMessage }
