export default function Loading() {
  return (
    <div className="min-h-screen bg-[var(--bg)] overflow-x-hidden">

      {/* Floating bottom dock placeholder (compact on mobile without Testimonials) */}
      <div className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 h-[50px] sm:h-[60px] w-[300px] sm:w-[440px] rounded-2xl bg-[var(--bg-card)]/85 border border-[var(--border)] backdrop-blur-md animate-pulse" />

      <main className="w-full md:w-[91.2%] max-w-[1055px] mx-auto px-3.5 sm:px-6 pt-8 md:pt-3 pb-10 sm:pb-12 space-y-10 sm:space-y-16">

        {/* ── Mobile-Only Open Centered Hero Skeleton ── */}
        <section className="md:hidden flex flex-col items-center space-y-5 pt-2 animate-pulse">
          <div className="p-1.5 rounded-t-full rounded-b-[24px] border-2 border-[#2B54E8]/40 dark:border-[#5B7CFA]/40">
            <div className="w-36 h-38 rounded-t-full rounded-b-[16px] bg-[var(--bg-card)]" />
          </div>
          <div className="flex flex-col items-center space-y-2 w-full">
            <div className="h-9 w-64 rounded-xl bg-[var(--bg-card)]" />
            <div className="h-5 w-44 rounded-lg bg-[#2B54E8]/20" />
          </div>
          <div className="space-y-2 w-full max-w-xs flex flex-col items-center">
            <div className="h-4 w-full rounded bg-[var(--bg-card)]" />
            <div className="h-4 w-11/12 rounded bg-[var(--bg-card)]" />
            <div className="h-4 w-4/5 rounded bg-[var(--bg-card)]" />
          </div>
          <div className="w-full grid grid-cols-2 gap-3 pt-1">
            <div className="h-12 w-full rounded-xl bg-[#2B54E8]/30" />
            <div className="h-12 w-full rounded-xl bg-[var(--bg-card)] border border-[var(--border)]" />
          </div>
          <div className="w-full flex items-center justify-between gap-3 pt-1">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex-1 h-[48px] flex items-center justify-center">
                <div className="w-[30px] h-[30px] rounded-lg bg-[var(--bg-card)]" />
              </div>
            ))}
          </div>
        </section>

        {/* ── Desktop-Only Open Hero skeleton (left text + right offset arch photo) ── */}
        <section className="hidden md:grid pt-8 pb-8 lg:pt-12 lg:pb-10 grid-cols-[minmax(0,1fr)_auto] gap-x-10 lg:gap-x-14 items-center">
          <div className="min-w-0 flex flex-col items-start space-y-5">
            <div className="space-y-2.5 w-full">
              <div className="h-12 lg:h-14 w-[420px] max-w-full rounded-xl bg-[var(--bg-card)] animate-pulse" />
              <div className="h-7 w-60 rounded-lg bg-[#2B54E8]/20 animate-pulse" />
            </div>
            <div className="space-y-2 w-full max-w-xl">
              <div className="h-4 w-full rounded bg-[var(--bg-card)] animate-pulse" />
              <div className="h-4 w-11/12 rounded bg-[var(--bg-card)] animate-pulse" />
              <div className="h-4 w-4/5 rounded bg-[var(--bg-card)] animate-pulse" />
            </div>
            <div className="flex items-center gap-3 pt-1">
              <div className="h-11 w-40 rounded-xl bg-[#2B54E8]/30 animate-pulse" />
              <div className="h-11 w-40 rounded-xl bg-[var(--bg-card)] border border-[#2B54E8]/30 animate-pulse" />
            </div>
            <div className="flex items-center gap-3.5 pt-1">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="w-10 h-10 rounded-xl bg-[var(--bg-card)] animate-pulse" />
              ))}
            </div>
          </div>

          <div className="shrink-0 p-2.5 rounded-t-full rounded-b-[30px] border-2 border-[#2B54E8]/40 dark:border-[#5B7CFA]/40 animate-pulse">
            <div className="w-[276px] h-[300px] lg:w-[320px] lg:h-[348px] rounded-t-full rounded-b-[20px] bg-[var(--bg-card)]" />
          </div>
        </section>

        {/* ── Experience skeleton (soft cool 2-col cards on desktop) ─────── */}
        <section className="space-y-6 sm:space-y-8">
          <div className="space-y-1.5">
            <div className="h-6 w-52 rounded-lg bg-[var(--bg-card)] animate-pulse" />
            <div className="h-3.5 w-60 rounded bg-[var(--bg-card)] animate-pulse" />
          </div>
          <div className="space-y-4 sm:space-y-5">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="p-5 sm:p-6 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] animate-pulse space-y-3">
                <div className="flex items-center justify-between gap-3 md:hidden">
                  <div className="space-y-2 flex-1">
                    <div className="h-5 w-3/4 rounded-md bg-[var(--bg)]" />
                    <div className="h-3.5 w-44 rounded bg-[var(--bg)]" />
                  </div>
                  <div className="w-4 h-3 rounded-sm bg-[var(--bg)] shrink-0" />
                </div>
                <div className="hidden md:grid md:grid-cols-[128px_minmax(0,1fr)] gap-6">
                  <div className="h-4 w-24 rounded bg-[#2B54E8]/20" />
                  <div className="space-y-2">
                    <div className="h-5 w-2/3 rounded bg-[var(--bg)]" />
                    <div className="h-3.5 w-48 rounded bg-[var(--bg)]" />
                    <div className="h-3.5 w-full rounded bg-[var(--bg)]" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Projects skeleton (wrapped cards) ── */}
        <section className="space-y-6 sm:space-y-8">
          <div className="space-y-1.5">
            <div className="h-6 w-44 rounded-lg bg-[var(--bg-card)] animate-pulse" />
            <div className="h-3.5 w-56 rounded bg-[var(--bg-card)] animate-pulse" />
          </div>

          <div className="space-y-4 md:space-y-0">
            <div className="flex md:hidden items-center gap-1 p-1 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] animate-pulse">
              <div className="flex-1 h-8 rounded-xl bg-[#2B54E8]/25" />
              <div className="flex-1 h-8 rounded-xl bg-transparent" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-y-5 md:gap-x-[5.8%]">
              {[...Array(2)].map((_, i) => (
                <div key={i} className={`p-3 sm:p-4 rounded-2xl bg-white dark:bg-[var(--bg-card)] border border-[var(--border)] space-y-3.5 animate-pulse ${i === 1 ? 'hidden md:block' : ''}`}>
                  <div className="h-[252px] sm:h-[272px] rounded-xl bg-[var(--bg-card)] dark:bg-[var(--bg)] border border-[var(--border)]" />
                  <div className="space-y-2.5 px-1 pb-1">
                    <div className="h-5 w-48 rounded-lg bg-[var(--bg-card)] dark:bg-[var(--bg)]" />
                    <div className="flex gap-2">
                      {[...Array(4)].map((__, j) => (
                        <div key={j} className="h-6 w-16 rounded-full bg-[var(--bg-card)] dark:bg-[var(--bg)] border border-[var(--border)]" />
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Skills skeleton (iconless header + untouched 5-col card) ── */}
        <section className="space-y-6 sm:space-y-8">
          <div className="space-y-1.5">
            <div className="h-6 w-48 rounded-lg bg-[var(--bg-card)] animate-pulse" />
            <div className="h-3.5 w-64 rounded bg-[var(--bg-card)] animate-pulse" />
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
                    className={`w-[2px] md:w-[3px] rounded-full ${i === 0 ? 'h-5 sm:h-7 md:h-9 bg-[var(--text-muted)]' : 'h-4 sm:h-5 md:h-7 bg-[var(--border)]'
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

        {/* ── Testimonials skeleton (soft cool cards) ───── */}
        <section className="space-y-6 sm:space-y-8">
          <div className="space-y-1.5">
            <div className="h-6 w-56 rounded-lg bg-[var(--bg-card)] animate-pulse" />
            <div className="h-3.5 w-48 rounded bg-[var(--bg-card)] animate-pulse" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="rounded-2xl p-5 sm:p-6 md:p-7 bg-[var(--bg-card)] border border-[var(--border)] animate-pulse space-y-4">
                <div className="hidden md:block space-y-2 pb-1">
                  <div className="h-4 w-full rounded bg-[var(--bg)]" />
                  <div className="h-4 w-5/6 rounded bg-[var(--bg)]" />
                </div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div className="w-10 h-10 rounded-full bg-[var(--bg)] shrink-0" />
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

        {/* ── Contact skeleton (map removed, editorial 2-col split) ── */}
        <section className="mt-5! sm:mt-8! pt-5 sm:pt-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6 animate-pulse">
              <div className="space-y-4">
                <div className="h-4 w-44 rounded bg-[var(--bg-card)]" />
                <div className="h-10 w-56 rounded-xl bg-[var(--bg-card)]" />
                <div className="space-y-2">
                  <div className="h-4 w-72 max-w-full rounded bg-[var(--bg-card)]" />
                  <div className="h-4 w-60 max-w-full rounded bg-[var(--bg-card)]" />
                </div>
              </div>
              <div className="divide-y divide-[var(--border)] border-t border-[var(--border)]">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="py-4 flex items-center gap-5">
                    <div className="h-3 w-20 rounded bg-[var(--bg-card)]" />
                    <div className="h-4 w-40 rounded bg-[var(--bg-card)]" />
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-7 h-[385px] rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] animate-pulse" />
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
