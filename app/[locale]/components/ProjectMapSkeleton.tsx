// app/[locale]/components/ProjectMapSkeleton.tsx

export function ProjectMapSkeleton() {
  return (
    <section
      className="relative w-full overflow-hidden bg-surface py-20 sm:py-24 lg:py-32 animate-pulse"
      aria-busy="true"
      aria-label="Loading project map"
      role="status"
    >
      {/* Background decoration — як у реальній секції */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-brand/[0.035] blur-[120px]" />
        <div className="absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-brand/[0.025] blur-[100px]" />
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 md:px-10 lg:px-16 xl:px-24">

        {/* HEADER */}
        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16 lg:mb-20">
          <div className="mb-5 flex justify-center">
            <div className="h-4 w-32 bg-ink/10 rounded" />
          </div>
          <div className="flex justify-center">
            <div className="h-8 sm:h-10 lg:h-12 w-full max-w-md bg-ink/10 rounded-lg" />
          </div>
          <div className="w-16 mx-auto h-px bg-ink/10 mt-4" />
          <div className="mx-auto mt-5 max-w-2xl space-y-2">
            <div className="h-3 w-full bg-ink/10 rounded" />
            <div className="h-3 w-2/3 mx-auto bg-ink/10 rounded" />
          </div>
        </div>

        {/* MAIN EXPLORER — grid 8/4 */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6 xl:gap-8">

          {/* MAP — lg:col-span-8 */}
          <div className="relative min-w-0 overflow-hidden rounded-[24px] border border-line bg-surface-card shadow-[0_15px_60px_rgba(0,0,0,0.045)] sm:rounded-[32px] lg:col-span-8">

            {/* Map header */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-line px-5 py-5 sm:px-8 sm:py-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-2" />
                <div className="space-y-2">
                  <div className="h-3 w-28 bg-ink/10 rounded" />
                  <div className="h-2.5 w-20 bg-ink/10 rounded" />
                </div>
              </div>
              <div className="h-8 w-24 rounded-full border border-line bg-surface-2" />
            </div>

            {/* Map canvas */}
            <div className="relative overflow-hidden bg-surface-card">
              {/* Subtle grid — залишаємо як є, він не заважає */}
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.12]"
                style={{
                  backgroundImage: `
                    linear-gradient(var(--line) 1px, transparent 1px),
                    linear-gradient(90deg, var(--line) 1px, transparent 1px)
                  `,
                  backgroundSize: '44px 44px',
                }}
              />

              <div className="relative mx-auto flex h-[420px] w-full items-center justify-center sm:h-[560px] md:h-[640px] lg:h-[700px] xl:h-[780px]">
                {/* Імітація карти — контур Німеччини як напівпрозора пляма */}
                <div className="relative h-[70%] w-[55%] opacity-30">
                  <div className="absolute inset-0 rounded-[40%_60%_55%_45%/50%_45%_55%_50%] bg-surface-2" />
                  {/* Маркери-крапки */}
                  <div className="absolute left-[35%] top-[45%] h-4 w-4 rounded-full bg-brand/30" />
                  <div className="absolute left-[55%] top-[35%] h-4 w-4 rounded-full bg-brand/30" />
                  <div className="absolute left-[45%] top-[60%] h-4 w-4 rounded-full bg-brand/30" />
                  <div className="absolute left-[65%] top-[55%] h-4 w-4 rounded-full bg-brand/30" />
                </div>
              </div>

              {/* Map legend */}
              <div className="relative z-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 border-t border-line px-4 py-5 sm:px-8">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="h-2.5 w-2.5 rounded-full bg-ink/10" />
                    <div className="h-3 w-20 bg-ink/10 rounded" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* PROJECT SIDEBAR — lg:col-span-4, прихований на мобільному */}
          <aside className="hidden min-w-0 flex-col overflow-hidden rounded-[24px] border border-line bg-surface-card shadow-[0_15px_60px_rgba(0,0,0,0.045)] sm:rounded-[32px] lg:col-span-4 lg:flex">

            {/* Sidebar header */}
            <div className="border-b border-line px-5 py-5 sm:px-7 sm:py-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <div className="h-2.5 w-24 bg-ink/10 rounded" />
                  <div className="h-5 w-32 bg-ink/10 rounded" />
                </div>
                <div className="h-11 w-11 rounded-xl bg-surface-2" />
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div className="h-3 w-24 bg-ink/10 rounded" />
                <div className="h-3 w-20 bg-ink/10 rounded" />
              </div>
            </div>

            {/* City selector */}
            <div className="border-b border-line px-5 py-4 sm:px-7">
              <div className="mb-3 h-2.5 w-28 bg-ink/10 rounded" />
              <div className="flex flex-wrap gap-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-8 rounded-full border border-line bg-surface-2"
                    style={{ width: `${60 + i * 12}px` }}
                  />
                ))}
              </div>
            </div>

            {/* Projects list — 3 skeleton карток */}
            <div className="flex-1 p-4 sm:p-5 lg:p-6">
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="flex gap-3 rounded-2xl border border-transparent bg-surface-2/70 p-3 sm:gap-4"
                  >
                    <div className="h-[76px] w-[88px] shrink-0 rounded-xl bg-ink/10 sm:h-[88px] sm:w-[104px]" />
                    <div className="flex min-w-0 flex-1 flex-col justify-center space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="h-2.5 w-12 bg-ink/10 rounded" />
                        <div className="h-4 w-4 bg-ink/10 rounded" />
                      </div>
                      <div className="h-4 w-3/4 bg-ink/10 rounded" />
                      <div className="h-3 w-1/2 bg-ink/10 rounded" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar footer */}
            <div className="flex items-center justify-between border-t border-line px-5 py-4 sm:px-7">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-ink/10" />
                <div className="h-2.5 w-20 bg-ink/10 rounded" />
              </div>
            </div>
          </aside>
        </div>
      </div>

      <span className="sr-only">Loading project map…</span>
    </section>
  )
}