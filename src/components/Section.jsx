import { cn } from "@/lib/utils"

const PADDING_VARIANTS = {
  none: "py-0",
  sm: "py-8",
  md: "py-12",
  lg: "py-20",
}

const BACKGROUND_VARIANTS = {
  default: "bg-background",
  muted: "bg-muted",
  card: "bg-card",
  transparent: "bg-transparent",
}

const MAX_WIDTH_VARIANTS = {
  sm: "max-w-2xl",
  md: "max-w-4xl",
  lg: "max-w-6xl",
  xl: "max-w-7xl",
  full: "max-w-none",
}

const COLUMN_VARIANTS = {
  1: "grid-cols-1",
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
  auto: "grid-cols-[repeat(auto-fit,minmax(16rem,1fr))]",
}

/**
 * Generic page-section wrapper. Owns section-level layout (heading, padding,
 * background, max-width, and an optional responsive grid) so that pages
 * composing it perform only composition and hold no layout logic of their own.
 *
 * @param {object} props
 * @param {string} [props.id]
 * @param {import('react').ElementType} [props.as] - Rendered wrapper element (default "section").
 * @param {string} [props.heading]
 * @param {string} [props.description]
 * @param {keyof typeof PADDING_VARIANTS} [props.padding]
 * @param {keyof typeof BACKGROUND_VARIANTS} [props.background]
 * @param {keyof typeof MAX_WIDTH_VARIANTS} [props.maxWidth]
 * @param {1 | 2 | 3 | 4 | "auto"} [props.columns] - When set, renders `children` in a responsive grid.
 * @param {string} [props.className]
 * @param {import('react').ReactNode} props.children
 */
function Section({
  id,
  as: Tag = "section",
  heading,
  description,
  padding = "md",
  background = "default",
  maxWidth = "xl",
  columns,
  className,
  children,
}) {
  return (
    <Tag
      id={id}
      className={cn(
        "w-full",
        PADDING_VARIANTS[padding] ?? PADDING_VARIANTS.md,
        BACKGROUND_VARIANTS[background] ?? BACKGROUND_VARIANTS.default
      )}>
      <div
        className={cn(
          "mx-auto flex flex-col gap-6 px-4 sm:px-6 lg:px-8",
          MAX_WIDTH_VARIANTS[maxWidth] ?? MAX_WIDTH_VARIANTS.xl,
          className
        )}>
        {(heading || description) && (
          <div className="flex flex-col gap-2">
            {heading && (
              <h2 className="text-2xl font-semibold text-foreground">{heading}</h2>
            )}
            {description && <p className="text-muted-foreground">{description}</p>}
          </div>
        )}

        {columns ? (
          <div className={cn("grid gap-6", COLUMN_VARIANTS[columns] ?? COLUMN_VARIANTS.auto)}>
            {children}
          </div>
        ) : (
          children
        )}
      </div>
    </Tag>
  );
}

export { Section }
