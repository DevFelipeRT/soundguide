import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

/**
 * Generic, domain-agnostic catalog card. A compound component: the root only
 * owns the surface (border/radius/shadow) and the interactive/link behavior;
 * `Card.Media`, `Card.Header`, `Card.Title`, `Card.Rating`,
 * `Card.Description`, `Card.Content`, and `Card.Price` are independent
 * visual slots the caller composes as children — the caller maps its own
 * entity fields onto whichever slots it needs and omits the rest, rather
 * than passing a fixed set of flat props and leaving some `undefined`.
 * Holds no layout/grid concerns of its own — that is `Section`'s job or the
 * consuming feature's grid wrapper.
 *
 * @param {object} props
 * @param {string} [props.href] - When set, renders the card as an anchor.
 * @param {() => void} [props.onClick] - Click handler; makes the card interactive.
 * @param {string} [props.className]
 * @param {import('react').ReactNode} props.children
 */
function Card({ href, onClick, className, children }) {
  const isInteractive = Boolean(href || onClick);
  const isButtonLike = isInteractive && !href;
  const Root = href ? 'a' : 'div';

  function handleKeyDown(event) {
    if (!isButtonLike) return;
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    onClick?.(event);
  }

  return (
    <Root
      href={href}
      onClick={onClick}
      onKeyDown={isButtonLike ? handleKeyDown : undefined}
      data-slot="card"
      className={cn(
        'group flex flex-col overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-xs transition-shadow h-full',
        isInteractive &&
          'cursor-pointer outline-none hover:shadow-md focus-visible:ring-3 focus-visible:ring-ring/50',
        className,
      )}
      {...(isButtonLike ? { role: 'button', tabIndex: 0 } : {})}
    >
      {children}
    </Root>
  );
}

/**
 * Media slot: image with an optional badge overlay. Renders nothing when no
 * `src` is given, so callers with no image (e.g. `GuideCard`) simply omit
 * this subcomponent instead of passing `image={undefined}`.
 *
 * @param {object} props
 * @param {string} [props.src]
 * @param {string} [props.alt]
 * @param {string} [props.badge] - Small label rendered over the media.
 */
function CardMedia({ src, alt = '', badge }) {
  if (!src) return null;

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-muted">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="size-full object-cover transition-transform group-hover:scale-105"
      />
      {badge && <Badge className="absolute top-2 left-2">{badge}</Badge>}
    </div>
  );
}

/** Body wrapper for the text slots below the media. */
function CardBody({ className, children }) {
  return <div className={cn('flex flex-1 flex-col gap-2 p-4', className)}>{children}</div>;
}

/** Title row: pairs `Card.Title` with an optional `Card.Rating` on the same line. */
function CardHeader({ children }) {
  return <div className="flex items-start justify-between gap-2">{children}</div>;
}

function CardTitle({ children }) {
  return <h3 className="text-base font-semibold text-foreground">{children}</h3>;
}

/**
 * @param {object} props
 * @param {number} [props.value] - Numeric rating (0-5); renders nothing when omitted.
 */
function CardRating({ value }) {
  if (typeof value !== 'number') return null;

  return (
    <span className="shrink-0 rounded-md bg-muted px-1.5 py-0.5 text-xs font-medium text-muted-foreground">
      ★ {value.toFixed(1)}
    </span>
  );
}

function CardDescription({ children }) {
  if (!children) return null;
  return <p className="text-sm text-muted-foreground">{children}</p>;
}

/** Free-form extra content (e.g. a guide's summary). */
function CardContent({ children }) {
  if (!children) return null;
  return <div className="text-sm text-muted-foreground">{children}</div>;
}

/**
 * Price slot. Takes already-formatted content as `children` rather than a
 * number — each feature owns its own currency/locale convention
 * (`headphones` formats USD via its own `formatPrice`), so the primitive no
 * longer bakes in a single locale (previously a hardcoded pt-BR/BRL
 * `toLocaleString`, flagged in docs/design-foundation/UI.md as a locale
 * assumption baked into an otherwise domain-agnostic component — no current
 * caller used it, since `HeadphoneCard` always routed pre-formatted USD
 * through the generic content slot instead).
 */
function CardPrice({ children }) {
  if (children == null) return null;
  return <p className="mt-auto pt-1 text-sm font-semibold text-foreground">{children}</p>;
}

Card.Media = CardMedia;
Card.Body = CardBody;
Card.Header = CardHeader;
Card.Title = CardTitle;
Card.Rating = CardRating;
Card.Description = CardDescription;
Card.Content = CardContent;
Card.Price = CardPrice;

export { Card };
