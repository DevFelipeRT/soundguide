import { useTranslation } from 'react-i18next';

import { Card } from '@/components/Card';
import { localize } from '@/lib/localize';
import { formatPrice } from '../lib/format.js';

/**
 * Thin, presentational adapter composing a Headphone entity onto
 * design-foundation's generic `Card` subcomponents. Holds no filter/sort
 * logic — all content arrives via the `headphone` prop.
 *
 * Price is rendered through `Card.Price`'s `children` slot as the feature's
 * own `formatPrice`-produced (USD) string — `Card.Price` no longer imposes a
 * currency/locale convention of its own, so this is now the direct, single
 * way to render a price rather than a workaround (see design.md Open
 * Questions — "Card price/rating prop expectations").
 *
 * @param {object} props
 * @param {object} props.headphone - A Headphone record (`{ id, name, type,
 *   description, rating, review, price, image }`).
 * @param {(headphone: object) => void} props.onSelect - Called with the full
 *   headphone record when the card is activated (click or Enter/Space).
 */
function HeadphoneCard({ headphone, onSelect }) {
  const { t, i18n } = useTranslation();
  const typeLabel = t(`headphones.types.${headphone.type}`, headphone.type);

  return (
    <Card onClick={() => onSelect(headphone)}>
      <Card.Media
        src={headphone.image}
        alt={t('headphones.imageAlt', { name: headphone.name })}
        badge={typeLabel}
      />
      <Card.Body>
        <Card.Header>
          <Card.Title>{headphone.name}</Card.Title>
          <Card.Rating value={headphone.rating} />
        </Card.Header>
        <div className="grow">
          <Card.Description classname="">
            {localize(headphone, 'description', i18n.language)}
          </Card.Description>
        </div>
        <Card.Price>{formatPrice(headphone.price)}</Card.Price>
      </Card.Body>
    </Card>
  );
}

export { HeadphoneCard };
