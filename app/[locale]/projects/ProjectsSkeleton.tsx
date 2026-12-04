// app/[locale]/projects/ProjectsSkeleton.tsx

export function ProjectsSkeleton() {
  return (
    <main
      className="min-h-screen pt-32 pb-20 bg-surface-2 animate-pulse"
      aria-busy="true"
      aria-label="Loading projects"
      role="status"
    >
      <div className="container mx-auto px-4 sm:px-6 md:px-10 lg:px-16 xl:px-24">

        {/* Заголовок */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="flex justify-center mb-3">
            <div className="h-4 w-32 bg-ink/10 rounded" />
          </div>
          <div className="flex justify-center">
            <div className="h-10 sm:h-12 lg:h-16 w-full max-w-lg bg-ink/10 rounded-lg" />
          </div>
          <div className="w-16 h-px bg-ink/10 mx-auto mt-4" />
          <div className="mt-6 space-y-2 max-w-2xl mx-auto">
            <div className="h-3 w-full bg-ink/10 rounded" />
            <div className="h-3 w-2/3 mx-auto bg-ink/10 rounded" />
          </div>
        </div>

        {/* Сітка проектів — 6 карток */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="relative rounded-2xl overflow-hidden border border-line bg-surface-card"
            >
              {/* image */}
              <div className="relative h-64 bg-ink/10" />

              {/* content */}
              <div className="p-5 space-y-2">
                <div className="h-5 w-3/4 bg-ink/10 rounded" />
                <div className="h-3 w-1/2 bg-ink/10 rounded" />
                <div className="space-y-1.5 pt-1">
                  <div className="h-3 w-full bg-ink/10 rounded" />
                  <div className="h-3 w-5/6 bg-ink/10 rounded" />
                </div>

                <div className="flex justify-between items-center pt-3">
                  <div className="flex gap-3">
                    <div className="h-3 w-12 bg-ink/10 rounded" />
                    <div className="h-3 w-10 bg-ink/10 rounded" />
                  </div>
                  <div className="h-3 w-16 bg-ink/10 rounded" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      <span className="sr-only">Loading projects…</span>
    </main>
  )
}