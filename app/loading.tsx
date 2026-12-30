export default function Loading() {
  return (
    <div className="min-h-screen bg-[var(--bg)] overflow-x-hidden">

      {/* Floating bottom dock placeholder */}
      <div className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 h-13 sm:h-14 w-[310px] sm:w-[370px] rounded-2xl bg-[var(--bg-card)]/85 border border-[var(--border)] backdrop-blur-md animate-pulse" />

      <main className="w-full md:w-[91.2%] max-w-[1055px] mx-auto px-3.5 sm:px-6 pt-10 sm:pt-14 pb-20 sm:pb-24 space-y-10 sm:space-y-16">

        {/* ── Hero skeleton ─────────────────────────────── */}
        <section className="py-2 sm:py-6 flex flex-col space-y-8 sm:space-y-10">
          {/* Full-width 2-line heading */}
          <div className="space-y-2.5 flex flex-col items-center md:items-start">
            <div className="h-10 sm:h-14 lg:h-[68px] w-72 sm:w-[440px] rounded-xl bg-[var(--bg-card)] animate-pulse" />
            <div className="h-6 sm:h-8 w-52 sm:w-72 rounded-lg bg-[var(--bg-card)] animate-pulse" />
          </div>

          {/* Photo + bio/buttons row */}
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8">
            <div className="shrink-0 w-48 h-52 sm:w-56 sm:h-60 md:w-[228px] md:h-[244px] rounded-none border border-[var(--border)] bg-[var(--bg-card)] animate-pulse" />

            <div className="flex-1 w-full flex flex-col justify-between md:min-h-[244px] space-y-5">
              <div className="space-y-4 flex flex-col items-center md:items-start">
                <div className="h-7 w-64 rounded-full bg-[var(--bg-card)] animate-pulse" />
                <div className="space-y-2 w-full max-w-2xl">
                  <div className="h-4 w-full rounded bg-[var(--bg-card)] animate-pulse" />
                  <div className="h-4 w-11/12 rounded bg-[var(--bg-card)] animate-pulse" />
                  <div className="h-4 w-4/5 rounded bg-[var(--bg-card)] animate-pulse" />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-36 rounded-xl bg-[var(--bg-card)] animate-pulse" />
                  <div className="h-10 w-36 rounded-xl bg-[var(--bg-card)] animate-pulse" />
                </div>
                <div className="flex items-center gap-2.5">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="w-10 h-10 rounded-xl bg-[var(--bg-card)] animate-pulse" />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Experience skeleton ───────────────────────── */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[var(--bg-card)] animate-pulse" />
            <div className="space-y-1.5">
              <div className="h-6 w-52 rounded-lg bg-[var(--bg-card)] animate-pulse" />
              <div className="h-3.5 w-44 rounded bg-[var(--bg-card)] animate-pulse" />
            </div>
          </div>
          <div className="space-y-6 ml-4 sm:ml-6">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="h-36 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] animate-pulse" />
            ))}
          </div>
        </section>

        {/* ── Projects skeleton ─────────────────────────── */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[var(--bg-card)] animate-pulse" />
            <div className="space-y-1.5">
              <div className="h-6 w-44 rounded-lg bg-[var(--bg-card)] animate-pulse" />
              <div className="h-3.5 w-48 rounded bg-[var(--bg-card)] animate-pulse" />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 w-full gap-y-5 md:gap-x-[5.8%]">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="space-y-2.5">
                <div className="h-[268px] sm:h-[292px] rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] animate-pulse" />
                <div className="space-y-2 px-1 pt-0.5">
                  <div className="h-6 w-48 rounded-lg bg-[var(--bg-card)] animate-pulse" />
                  <div className="h-px w-full bg-[var(--border)]/70" />
                  <div className="flex items-center justify-between gap-2 pt-0.5">
                    <div className="flex gap-1.5">
                      {[...Array(3)].map((__, j) => (
                        <div key={j} className="h-6 w-16 rounded-lg bg-[var(--bg-card)] animate-pulse" />
                      ))}
                    </div>
                    <div className="h-5 w-20 rounded bg-[var(--bg-card)] animate-pulse" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Skills & Continuous Activity skeleton ──────── */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[var(--bg-card)] animate-pulse" />
            <div className="space-y-1.5">
              <div className="h-6 w-48 rounded-lg bg-[var(--bg-card)] animate-pulse" />
              <div className="h-3.5 w-40 rounded bg-[var(--bg-card)] animate-pulse" />
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-44 rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] animate-pulse" />
            ))}
          </div>
        </section>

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

        {/* ── Contact & Map skeleton (50/50) ────────────── */}
        <section className="space-y-6 pt-10 border-t border-[var(--border)]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[var(--bg-card)] animate-pulse" />
              <div className="space-y-1.5">
                <div className="h-6 w-36 rounded-lg bg-[var(--bg-card)] animate-pulse" />
                <div className="h-3.5 w-48 rounded bg-[var(--bg-card)] animate-pulse" />
              </div>
            </div>
            <div className="h-7 w-40 rounded-full bg-[var(--bg-card)] animate-pulse" />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-6 h-[340px] rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] animate-pulse" />
            <div className="hidden lg:block lg:col-span-6 lg:w-[95%] lg:ml-auto h-[340px] rounded-2xl bg-[var(--bg-card)] border border-[var(--border)] animate-pulse" />
          </div>
        </section>

      </main>
    </div>
  );
}
