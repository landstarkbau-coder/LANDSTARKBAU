// app/[locale]/projects/[id]/ProjectDetailSkeleton.tsx

export function ProjectDetailSkeleton() {
  return (
    <main
      className="min-h-screen pt-24 pb-20 bg-surface-2 animate-pulse"
      aria-busy="true"
      aria-label="Loading project details"
      role="status"
    >
      <div className="container mx-auto px-4 sm:px-6 md:px-10 lg:px-16 xl:px-24">

        {/* Заголовок проекту */}
        <div className="mb-10">
          <div className="h-3 w-24 bg-ink/10 rounded mb-3" />
          <div className="h-10 md:h-12 lg:h-16 w-full max-w-2xl bg-ink/10 rounded-lg mb-2" />
          <div className="h-5 w-2/3 max-w-md bg-ink/10 rounded" />
          <div className="w-16 h-px bg-ink/10 mt-4" />
        </div>

        {/* Фотогалерея */}
        <div className="mb-16">
          <div className="h-7 w-32 bg-ink/10 rounded mb-6" />

          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="relative aspect-square overflow-hidden rounded-lg bg-ink/10"
              />
            ))}
          </div>
        </div>

        {/* Контент — 2 колонки */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Ліва колонка */}
          <div className="lg:col-span-2 space-y-6">
            {/* about */}
            <div className="space-y-3">
              <div className="h-7 w-32 bg-ink/10 rounded" />
              <div className="space-y-2 pt-1">
                <div className="h-3 w-full bg-ink/10 rounded" />
                <div className="h-3 w-full bg-ink/10 rounded" />
                <div className="h-3 w-5/6 bg-ink/10 rounded" />
                <div className="h-3 w-4/5 bg-ink/10 rounded" />
              </div>
            </div>

            {/* services */}
            <div className="pt-4 space-y-3">
              <div className="h-6 w-28 bg-ink/10 rounded" />
              <div className="flex flex-wrap gap-2 pt-1">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-7 rounded-full border border-line bg-surface-card"
                    style={{ width: `${70 + i * 12}px` }}
                  />
                ))}
              </div>
            </div>

            {/* materials */}
            <div className="space-y-3">
              <div className="h-6 w-32 bg-ink/10 rounded" />
              <div className="flex flex-wrap gap-2 pt-1">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-7 rounded-full border border-line bg-surface-card"
                    style={{ width: `${80 + i * 15}px` }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Права колонка */}
          <div className="space-y-6">
            {/* details card */}
            <div className="rounded-2xl p-6 border border-line bg-surface-card">
              <div className="h-6 w-24 bg-ink/10 rounded mb-4" />
              <div className="space-y-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="flex justify-between">
                    <div className="h-3.5 w-20 bg-ink/10 rounded" />
                    <div className="h-3.5 w-16 bg-ink/10 rounded" />
                  </div>
                ))}
              </div>
            </div>

            {/* contact card */}
            <div className="rounded-2xl p-6 border border-line bg-surface-card text-center">
              <div className="h-3 w-3/4 mx-auto bg-ink/10 rounded mb-4" />
              <div className="h-10 w-full bg-ink/10 rounded-full" />
            </div>
          </div>

        </div>

        {/* Навігація */}
        <div className="mt-16 pt-8 border-t border-line flex justify-between">
          <div className="h-4 w-24 bg-ink/10 rounded" />
          <div className="h-4 w-24 bg-ink/10 rounded" />
        </div>

      </div>

      <span className="sr-only">Loading project details…</span>
    </main>
  )
}