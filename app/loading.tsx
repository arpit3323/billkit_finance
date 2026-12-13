export default function Loading() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-12" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading</span>
      <div className="h-4 w-40 animate-pulse rounded bg-muted" />
      <div className="h-10 w-2/3 animate-pulse rounded-lg bg-muted" />
      <div className="h-5 w-1/2 animate-pulse rounded bg-muted" />
      <div className="grid gap-4 md:grid-cols-2">
        <div className="h-64 animate-pulse rounded-xl bg-muted" />
        <div className="h-64 animate-pulse rounded-xl bg-muted" />
      </div>
    </div>
  )
}
