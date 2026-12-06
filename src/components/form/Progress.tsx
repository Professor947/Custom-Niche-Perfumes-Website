import { content } from "@/content";

const F = content.form;

/** Progress bar + step list. Steps already reached are buttons, so clients can revisit any answer. */
export function Progress({ current, maxStep, onJump }: { current: number; maxStep: number; onJump: (step: number) => void }) {
  const total = F.stepTitles.length;
  const pct = ((current + 1) / total) * 100;
  return (
    <nav aria-label="Form progress">
      <div className="flex items-baseline justify-between text-sm">
        <p className="font-medium tracking-wide text-gold-deep" aria-live="polite">
          {F.progress(current + 1, total)}
        </p>
        <p className="text-stone sm:hidden">{F.stepTitles[current]}</p>
      </div>
      <div className="mt-3 h-[3px] w-full bg-line" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={current + 1} aria-label={F.progress(current + 1, total)}>
        <div className="h-full bg-ink transition-[width] duration-500" style={{ width: `${pct}%` }} />
      </div>
      <ol className="mt-3 grid grid-cols-7 gap-1 sm:gap-2">
        {F.stepTitles.map((t, i) => {
          const isCurrent = i === current;
          const reachable = i <= maxStep;
          return (
            <li key={t}>
              <button
                type="button"
                onClick={() => onJump(i)}
                disabled={!reachable || isCurrent}
                aria-current={isCurrent ? "step" : undefined}
                aria-label={F.goToStep(i + 1, t)}
                className={`flex min-h-11 w-full flex-col items-center gap-1 text-center text-xs leading-tight sm:items-start sm:text-left ${
                  isCurrent ? "font-medium text-ink" : reachable ? "cursor-pointer text-stone underline-offset-4 hover:text-ink hover:underline" : "cursor-default text-stone/60"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`flex h-7 w-7 items-center justify-center rounded-full border text-[0.7rem] sm:hidden ${
                    isCurrent ? "border-ink bg-ink text-ivory" : reachable ? "border-ink text-ink" : "border-line"
                  }`}
                >
                  {i + 1}
                </span>
                <span className="hidden sm:inline">{t}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
