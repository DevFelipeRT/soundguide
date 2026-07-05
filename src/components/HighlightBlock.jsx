import { cn } from '@/lib/utils';

/**
 * Generic featured/CTA block. A compound component: the root only owns the
 * surface (border, padding, alignment, background variant); `.Media`,
 * `.Icon`, `.Title`, `.Description`, and `.Action` are independent slots the
 * caller composes as children. Renders a Home Highlight (icon or image,
 * title, description, call to action) or a guide `highlight` content block
 * equally; it names no entity and never embeds a route literal or label
 * string — `.Action`'s children are always a rendered node supplied by the
 * caller. `.Media` and `.Icon` are mutually exclusive by construction now —
 * the caller renders whichever one it has, rather than the component
 * guessing precedence between an `image` and an `icon` prop.
 *
 * @param {object} props
 * @param {"start" | "center"} [props.align]
 * @param {"default" | "muted"} [props.variant]
 * @param {string} [props.className]
 * @param {import('react').ReactNode} props.children
 */
function HighlightBlock({ align = 'start', variant = 'default', className, children }) {
  return (
    <div
      data-slot="highlight-block"
      className={cn(
        'flex flex-col gap-3 rounded-xl border border-border p-6 h-full',
        variant === 'muted' ? 'bg-muted' : 'bg-card',
        align === 'center' && 'items-center text-center',
        className,
      )}
    >
      {children}
    </div>
  );
}

/**
 * @param {object} props
 * @param {string} [props.src]
 * @param {string} [props.alt]
 */
function HighlightBlockMedia({ src, alt = '' }) {
  if (!src) return null;
  return <img src={src} alt={alt} loading="lazy" className="h-32 w-full rounded-lg object-cover" />;
}

function HighlightBlockIcon({ children }) {
  return (
    <span className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
      {children}
    </span>
  );
}

function HighlightBlockTitle({ children }) {
  return <h3 className="text-lg font-semibold text-foreground">{children}</h3>;
}

function HighlightBlockDescription({ children }) {
  if (!children) return null;
  return <p className="text-sm text-muted-foreground flex-1 grow">{children}</p>;
}

function HighlightBlockAction({ children }) {
  if (!children) return null;
  return <div className="mt-1">{children}</div>;
}

HighlightBlock.Media = HighlightBlockMedia;
HighlightBlock.Icon = HighlightBlockIcon;
HighlightBlock.Title = HighlightBlockTitle;
HighlightBlock.Description = HighlightBlockDescription;
HighlightBlock.Action = HighlightBlockAction;

export { HighlightBlock };
