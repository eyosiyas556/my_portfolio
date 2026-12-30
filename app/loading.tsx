export default function Loading() {
  return (
    <div className="min-h-screen bg-[var(--bg)] overflow-x-hidden">

      {/* Floating bottom dock placeholder (compact on mobile without Testimonials) */}
      <div className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 h-[50px] sm:h-[60px] w-[300px] sm:w-[440px] rounded-2xl bg-[var(--bg-card)]/85 border border-[var(--border)] backdrop-blur-md animate-pulse" />

      <main className="w-full md:w-[91.2%] max-w-[1055px] mx-auto px-3.5 sm:px-6 pt-10 sm:pt-14 md:pt-3 pb-10 sm:pb-12 space-y-10 sm:space-y-16">

        {/* ── Hero skeleton (mobile: photo -> name -> bio/buttons/full-width icons) ── */}
        <section className="py-2 sm:py-6 md:pt-2 grid grid-cols-1 md:grid-cols-[228px_minmax(0,1fr)] gap-y-5 md:gap-y-10 md:gap-x-8">
          {/* Name & title */}
          <div className="order-2 md:order-1 md:col-span-2 space-y-2.5 flex flex-col items-start">
            <div className="h-9 sm:h-14 lg:h-[72px] w-72 sm:w-[440px] rounded-xl bg-[var(--bg-card)] animate-pulse" />
            <div className="h-6 sm:h-8 w-52 sm:w-72 rounded-lg bg-[var(--bg-card)] animate-pulse" />
          </div>

          {/* Sharp profile photo */}
          <div className="order-1 md:order-2 flex justify-start shrink-0">
            <div className="w-48 h-52 sm:w-56 sm:h-60 md:w-[228px] md:h-[244px] rounded-none border border-[var(--border)] bg-[var(--bg-card)] animate-pulse" />
          </div>

          {/* Location pill (desktop only) + bio + buttons + social icons */}
          <div className="order-3 min-w-0 flex flex-col justify-between md:min-h-[244px] space-y-5">
            <div className="space-y-4 flex flex-col items-start">
              <div className="hidden md:block h-7 w-64 rounded-full bg-[var(--bg-card)] animate-pulse" />
              <div className="space-y-2 w-full max-w-2xl">
                <div className="h-4 w-full rounded bg-[var(--bg-card)] animate-pulse" />
                <div className="h-4 w-11/12 rounded bg-[var(--bg-card)] animate-pulse" />
                <div className="h-4 w-4/5 rounded bg-[var(--bg-card)] animate-pulse" />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-36 rounded-xl bg-[var(--bg-card)] animate-pulse" />
                <div className="h-10 w-36 rounded-xl bg-[var(--bg-card)] animate-pulse" />
              </div>
              <div className="w-full sm:w-auto flex items-center justify-between sm:justify-start gap-3 sm:gap-2.5">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="flex-1 sm:flex-none h-[48px] sm:w-11 sm:h-11 flex items-center justify-center sm:rounded-xl sm:bg-[var(--bg-card)] sm:border sm:border-[var(--border)] animate-pulse">
                    <div className="w-[30px] h-[30px] sm:hidden rounded-lg bg-[var(--bg-card)]" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Experience skeleton (collapsed cards) ─────── */}
        <section className="space-y-6 sm:space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[var(--bg-card)] border border-[var(--border)] animate-pulse" />
            <div className="space-y-1.5">
              <div className="h-6 w-52 rounded-lg bg-[var(--bg-card)] animate-pulse" />
              <div className="h-3.5 w-44 rounded bg-[var(--bg-card)] animate-pulse" />
            </div>
          </div>
          <div className="space-y-6 ml-4 sm:ml-6">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="p-5 sm:p-6 rounded-2xl bg-transparent border border-[var(--border)]/55 animate-pulse space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="space-y-2.5 flex-1">
                    <div className="h-5 w-3/4 rounded-md bg-[var(--bg)]" />
                    <div className="h-3.5 w-44 rounded bg-[var(--bg)]" />
                  </div>
                  <div className="md:hidden w-4 h-3 rounded-sm bg-[var(--bg)] shrink-0" />
                </div>
                <div className="hidden md:block pt-3 border-t border-[var(--border)]/70 space-y-2">
                  <div className="h-3.5 w-full rounded bg-[var(--bg)]" />
                  <div className="h-3.5 w-4/5 rounded bg-[var(--bg)]" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Projects skeleton (segmented bar + 1 card on mobile, 2 on md+) ── */}
        <section className="space-y-6 sm:space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[var(--bg-card)] border border-[var(--border)] animate-pulse" />
            <div className="space-y-1.5">
              <div className="h-6 w-44 rounded-lg bg-[var(--bg-card)] animate-pulse" />
              <div className="h-3.5 w-48 rounded bg-[var(--bg-card)] animate-pulse" />
            </div>
          </div>

          <div className="space-y-4 md:space-y-0">
            {/* Mobile-only unified segmented filter bar */}
            <div className="flex md:hidden items-center gap-1 p-1 rounded-2xl border border-[var(--border)]/55 bg-transparent animate-pulse">
              <div className="flex-1 h-8 rounded-xl bg-[var(--bg)]" />
              <div className="flex-1 h-8 rounded-xl bg-transparent" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-y-5 md:gap-x-[5.8%]">
              {[...Array(2)].map((_, i) => (
                <div key={i} className={`space-y-2.5 ${i === 1 ? 'hidden md:block' : ''}`}>
                  <div className="h-[268px] sm:h-[292px] rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] animate-pulse" />
                  <div className="space-y-2.5 px-1 pt-0.5">
                    <div className="h-6 w-48 rounded-lg bg-[var(--bg-card)] animate-pulse" />
                    <div className="h-px w-full bg-[var(--border)]/70" />
                    <div className="h-11 w-full rounded-xl bg-transparent border border-[var(--border)]/55 animate-pulse" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Skills skeleton (external header + full-width card) ── */}
        <section className="space-y-6 sm:space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[var(--bg-card)] border border-[var(--border)] animate-pulse" />
            <div className="space-y-1.5">
              <div className="h-6 w-48 rounded-lg bg-[var(--bg-card)] animate-pulse" />
              <div className="h-3.5 w-64 rounded bg-[var(--bg-card)] animate-pulse" />
            </div>
          </div>

          <div className="w-full rounded-2xl sm:rounded-3xl p-2.5 sm:p-6 md:px-9 md:py-8 bg-[var(--bg-card)] border border-[var(--border)] animate-pulse">
            <div className="flex items-center gap-1.5 sm:gap-5 md:gap-8 lg:gap-10">
              <div className="shrink-0 w-5 sm:w-8 md:w-10 flex items-center justify-center gap-1 sm:gap-2.5">
                <div className="w-2 md:w-3 h-8 md:h-12 rounded bg-[var(--bg)]" />
                <div className="w-[2px] md:w-[3px] h-10 md:h-16 rounded-full bg-[var(--border)]" />
              </div>
              <div className="flex-1 grid grid-cols-5 gap-1.5 sm:gap-3 md:gap-4 lg:gap-5">
                {[...Array(10)].map((_, i) => (
                  <div
                    key={i}
                    className="w-full h-[52px] sm:h-[66px] md:h-[70px] lg:h-[74px] rounded-lg sm:rounded-xl bg-[var(--bg)] border border-[var(--border)]/60"
                  />
                ))}
              </div>
              <div className="shrink-0 flex flex-col items-center gap-1 sm:gap-2 md:gap-2.5 px-0.5 sm:px-1 md:px-2">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className={`w-[2px] md:w-[3px] rounded-full ${
                      i === 0 ? 'h-5 sm:h-7 md:h-9 bg-[var(--text-muted)]' : 'h-4 sm:h-5 md:h-7 bg-[var(--border)]'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Continuous Activity skeleton ──────────────── */}
        <section className="space-y-4">
          <div className="flex items-baseline justify-between">
            <div className="h-7 w-52 rounded-lg bg-[var(--bg-card)] animate-pulse" />
            <div className="h-4 w-28 rounded bg-[var(--bg-card)] animate-pulse" />
          </div>
          <div className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border)] p-5 sm:p-7 space-y-6 animate-pulse">
            <div className="flex items-center justify-between">
              <div className="h-8 w-44 rounded-full bg-[var(--bg)]" />
              <div className="w-8 h-8 rounded-full bg-[var(--bg)]" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-5 border-b border-[var(--border)]">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="space-y-2">
                  <div className="h-8 w-16 rounded-lg bg-[var(--bg)]" />
                  <div className="h-3 w-24 rounded bg-[var(--bg)]" />
                </div>
              ))}
            </div>
            <div className="h-28 w-full rounded-xl bg-[var(--bg)]" />
          </div>
        </section>

        {/* ── Testimonials skeleton (collapsed cards) ───── */}
        <section className="space-y-6 sm:space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[var(--bg-card)] border border-[var(--border)] animate-pulse" />
            <div className="space-y-1.5">
              <div className="h-6 w-56 rounded-lg bg-[var(--bg-card)] animate-pulse" />
              <div className="h-3.5 w-44 rounded bg-[var(--bg-card)] animate-pulse" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="rounded-2xl p-5 sm:p-6 md:p-8 bg-transparent border border-[var(--border)]/55 animate-pulse space-y-4">
                <div className="hidden md:block space-y-2 pb-4 border-b border-[var(--border)]">
                  <div className="h-4 w-full rounded bg-[var(--bg)]" />
                  <div className="h-4 w-5/6 rounded bg-[var(--bg)]" />
                </div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0 flex-1">
                    <div className="w-11 h-11 rounded-xl bg-[var(--bg)] shrink-0" />
                    <div className="space-y-1.5 flex-1">
                      <div className="h-4 w-32 rounded bg-[var(--bg)]" />
                      <div className="h-3 w-40 rounded bg-[var(--bg)]" />
                    </div>
                  </div>
                  <div className="md:hidden w-4 h-3 rounded-sm bg-[var(--bg)] shrink-0" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Contact & Map skeleton (halved gap, 50/50) ── */}
        <section className="mt-5! sm:mt-8! space-y-6 sm:space-y-8 pt-5 sm:pt-6 border-t border-[var(--border)]">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[var(--bg-card)] border border-[var(--border)] animate-pulse" />
              <div className="space-y-1.5">
                <div className="h-6 w-36 rounded-lg bg-[var(--bg-card)] animate-pulse" />
                <div className="h-3.5 w-48 rounded bg-[var(--bg-card)] animate-pulse" />
              </div>
            </div>
            <div className="h-7 w-40 rounded-full bg-[var(--bg-card)] animate-pulse" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-6 h-[260px] rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] animate-pulse" />
            <div className="hidden lg:block lg:col-span-6 lg:w-[95%] lg:ml-auto h-[260px] rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] animate-pulse" />
          </div>
        </section>

      </main>

      {/* ── Footer skeleton (inline left + right) ──────── */}
      <footer className="border-t border-[var(--border)]/60 pb-20 sm:pb-24">
        <div className="w-full md:w-[91.2%] max-w-[1055px] mx-auto px-3.5 sm:px-6 py-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="h-4 w-20 rounded bg-[var(--bg-card)] animate-pulse" />
            <div className="hidden sm:block h-4 w-36 rounded bg-[var(--bg-card)] animate-pulse" />
            <div className="h-4 w-14 rounded bg-[var(--bg-card)] animate-pulse" />
          </div>
          <div className="h-4 w-20 rounded bg-[var(--bg-card)] animate-pulse" />
        </div>
      </footer>
    </div>
  );
}
