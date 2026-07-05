import { useTranslation } from 'react-i18next'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { localize } from '@/lib/localize'

/**
 * Wraps design-foundation's `accordion` primitive in single-open, collapsible
 * mode — one FAQ Item expanded at a time, and the open item can be collapsed
 * back to none (design.md Component Decision "FaqAccordion"). Show/hide is
 * entirely the primitive's concern (Radix/base-ui); this component adds no
 * jQuery and no feature state, only the FAQ → accordion field mapping.
 *
 * @param {object} props
 * @param {object[]} props.items - FAQ Item records ({ id, question, answer }).
 */
function FaqAccordion({ items }) {
  const { i18n } = useTranslation()

  return (
    <Accordion type="single" collapsible>
      {items.map((item) => (
        <AccordionItem key={item.id} value={item.id}>
          <AccordionTrigger>{localize(item, 'question', i18n.language)}</AccordionTrigger>
          <AccordionContent>{localize(item, 'answer', i18n.language)}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

export { FaqAccordion }
