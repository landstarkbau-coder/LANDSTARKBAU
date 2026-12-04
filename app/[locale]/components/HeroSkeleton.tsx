// app/[locale]/components/HeroSkeleton.tsx

export function HeroSkeleton() {
  return (
    <section
      className="relative w-full min-h-screen overflow-hidden bg-neutral-900 animate-pulse"
      aria-busy="true"
      aria-label="Loading projects"
    >
      {/* Імітація фону */}
      <div className="absolute inset-0 bg-gradient-to-b from-neutral-800 via-neutral-900 to-black" />

      {/* Основний контент — той самий layout, що й у Hero */}
      <div className="relative mt-18 lg:mt-0 min-h-screen flex flex-col justify-center px-4 sm:px-6 md:px-10 lg:px-16 xl:px-24 py-8 sm:py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-center">

          {/* ЛІВА КОЛОНКА — skeleton тексту */}
          <div className="max-w-full lg:max-w-2xl z-10 space-y-4">
            {/* location */}
            <div className="h-3 w-24 sm:w-32 bg-white/10 rounded" />

            {/* H1 — два рядки */}
            <div className="space-y-3">
              <div className="h-10 sm:h-14 md:h-16 lg:h-14 xl:h-20 w-full max-w-xl bg-white/10 rounded-lg" />
              <div className="h-10 sm:h-14 md:h-16 lg:h-14 xl:h-20 w-3/4 max-w-md bg-white/10 rounded-lg" />
            </div>

            {/* description — три рядки */}
            <div className="space-y-2 pt-2">
              <div className="h-4 w-full max-w-lg bg-white/10 rounded" />
              <div className="h-4 w-full max-w-lg bg-white/10 rounded" />
              <div className="h-4 w-2/3 max-w-sm bg-white/10 rounded" />
            </div>

            {/* кнопка */}
            <div className="pt-4 sm:pt-6 md:pt-8 lg:pt-10">
              <div className="h-10 sm:h-11 md:h-12 w-40 sm:w-48 bg-white/10 rounded-full" />
            </div>
          </div>

          {/* ПРАВА КОЛОНКА — skeleton карток */}
          <div className="flex flex-col items-end md:mt-16">

            {/* ДЕСКТОП: 3 картки */}
            <div className="hidden lg:block w-full max-w-sm">
              <div className="relative h-[480px] flex items-center justify-center">
                <div className="relative w-full space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="flex items-center gap-4 p-4 rounded-xl bg-white/5"
                      style={{ opacity: i === 1 ? 1 : 0.5 }}
                    >
                      <div className="w-20 h-20 rounded-lg bg-white/10 flex-shrink-0" />
                      <div className="flex-1 space-y-2">
                        <div className="h-2 w-16 bg-white/10 rounded" />
                        <div className="h-4 w-3/4 bg-white/10 rounded" />
                        {i === 1 && (
                          <div className="h-2 w-12 bg-white/10 rounded mt-1" />
                        )}
                      </div>
                      {i === 1 && (
                        <div className="w-0.5 h-12 rounded-full bg-white/20" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* МОБІЛЬНЕ: 3 картки */}
            <div className="lg:hidden w-full">
              <div className="relative h-[420px] flex items-start justify-start">
                <div className="relative w-full space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="flex items-center gap-3 p-3 rounded-xl bg-white/5"
                      style={{ opacity: i === 1 ? 1 : 0.5 }}
                    >
                      <div className="w-16 h-16 rounded-lg bg-white/10 flex-shrink-0" />
                      <div className="flex-1 space-y-2">
                        <div className="h-2 w-12 bg-white/10 rounded" />
                        <div className="h-3 w-3/4 bg-white/10 rounded" />
                        {i === 1 && (
                          <div className="h-2 w-10 bg-white/10 rounded mt-1" />
                        )}
                      </div>
                      {i === 1 && (
                        <div className="w-0.5 h-10 rounded-full bg-white/20" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Лічильник */}
            <div className="text-right mt-6 sm:mt-8 lg:mt-4">
              <div className="flex items-baseline gap-1 justify-end">
                <div className="h-10 sm:h-12 md:h-14 lg:h-16 w-16 sm:w-20 bg-white/10 rounded" />
                <div className="h-4 w-8 bg-white/10 rounded ml-2" />
              </div>
              <div className="w-8 sm:w-10 lg:w-12 h-px bg-white/20 mt-1 ml-auto" />
            </div>

          </div>
        </div>
      </div>

      {/* Нижня лінія */}
      <div className="absolute bottom-3 sm:bottom-4 md:bottom-6 left-4 sm:left-6 md:left-8 lg:left-12 right-4 sm:right-6 md:right-8 lg:right-12 h-px bg-white/10 pointer-events-none" />
    </section>
  )
}