/**
 * Generic, presentational not-found state. Free of routing coupling and
 * domain knowledge (design.md Component Decision 5) — the caller supplies
 * its own `action` node (typically a `Button`-wrapped `<Link>`) so this
 * component can be reused both by the catch-all `NotFound` page and, later,
 * by the `guides` feature's unresolved-slug branch on the Guide Article page.
 *
 * @param {object} props
 * @param {string} props.title
 * @param {string} props.description
 * @param {import('react').ReactNode} props.action
 */
function NotFoundState({ title, description, action }) {
  return (
    <div className="flex flex-col items-center gap-4 py-16 text-center">
      <h1 className="text-3xl font-semibold text-foreground">{title}</h1>
      <p className="max-w-prose text-muted-foreground">{description}</p>
      {action}
    </div>
  )
}

export { NotFoundState }
