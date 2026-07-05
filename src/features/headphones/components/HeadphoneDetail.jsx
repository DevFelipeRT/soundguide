import { useTranslation } from 'react-i18next'

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { localize } from '@/lib/localize'
import { formatPrice } from '../lib/format.js'

/**
 * Presentational detail view for a single Headphone, built entirely on
 * design-foundation's `dialog.jsx` (no bespoke modal). Open whenever
 * `headphone` is non-null; renders `name`, the full `description` and
 * `review` alongside `type`, formatted `price`, and `rating`. Dismissal (close
 * button, backdrop click, or Escape) reports back through `onOpenChange`.
 *
 * @param {object} props
 * @param {object | null} props.headphone - The selected Headphone, or `null`
 *   when the dialog is closed.
 * @param {(open: boolean) => void} props.onOpenChange - Called with `false`
 *   on any dismissal.
 */
function HeadphoneDetail({ headphone, onOpenChange }) {
  const { t, i18n } = useTranslation()
  const open = headphone !== null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        {headphone && (
          <>
            <DialogHeader>
              <DialogTitle>{headphone.name}</DialogTitle>
              <DialogDescription>{localize(headphone, 'description', i18n.language)}</DialogDescription>
            </DialogHeader>

            <div className="flex items-center gap-3 text-sm">
              <Badge variant="secondary">
                {t(`headphones.types.${headphone.type}`, headphone.type)}
              </Badge>
              <span className="font-semibold text-foreground">
                {formatPrice(headphone.price)}
              </span>
              <span aria-hidden="true" className="text-muted-foreground">
                •
              </span>
              <span className="text-muted-foreground">
                ★ {headphone.rating.toFixed(1)}
              </span>
            </div>

            <p className="text-sm whitespace-pre-line text-foreground">
              {localize(headphone, 'review', i18n.language)}
            </p>

            <DialogFooter>
              <DialogClose render={<Button variant="outline">{t('headphones.close')}</Button>} />
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

export { HeadphoneDetail }
