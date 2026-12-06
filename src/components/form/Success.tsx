"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useRef } from "react";
import { content, whatsappLink } from "@/content";
import { buttonClass, Ornament } from "../ui";
import { calendlyUrl, type CalendlyPrefill } from "@/lib/calendly";
import type { Submission } from "@/lib/enquiry";
import { buildSummary } from "@/lib/summary";

const S = content.form.success;

export type SuccessInfo = CalendlyPrefill & { brief: Submission };

declare global {
  interface Window {
    Calendly?: { initInlineWidget: (opts: { url: string; parentElement: HTMLElement }) => void };
  }
}

export function Success({ info }: { info: SuccessInfo }) {
  const ref = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const url = calendlyUrl(info);

  const init = () => {
    if (ref.current && window.Calendly && !ref.current.childElementCount) {
      window.Calendly.initInlineWidget({ url, parentElement: ref.current });
    }
  };

  useEffect(() => {
    headingRef.current?.focus();
    init(); // script may already be loaded from an earlier visit
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <Ornament />
      <h2 ref={headingRef} tabIndex={-1} className="mt-6 font-serif text-4xl leading-tight font-medium focus:outline-none sm:text-5xl">
        {S.title(info.name.split(" ")[0] || info.name)}
      </h2>
      <p className="mt-4 max-w-xl text-lg leading-relaxed text-stone">{S.body}</p>

      <h3 className="mt-12 mb-4 text-xs font-medium tracking-[0.25em] text-gold-deep uppercase">{S.calendlyTitle}</h3>
      <div ref={ref} className="min-h-[700px] w-full border border-line bg-paper" aria-label={S.calendlyTitle} />
      <Script src="https://assets.calendly.com/assets/external/widget.js" strategy="afterInteractive" onReady={init} />

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <a href={url} target="_blank" rel="noopener noreferrer" className={buttonClass("primary")}>
          {S.calendlyFallback} ↗
        </a>
        <a href={whatsappLink(content.whatsapp.defaultMessage)} target="_blank" rel="noopener noreferrer" className={buttonClass("secondary")}>
          {S.whatsapp}
        </a>
      </div>
      <details className="mt-10 border border-line bg-paper/60">
        <summary className="cursor-pointer px-5 py-4 font-serif text-xl font-medium">{S.viewBrief}</summary>
        <div className="divide-y divide-line/70 border-t border-line">
          {buildSummary(info.brief).map((sec) => (
            <div key={sec.key} className="px-5 py-4">
              <h3 className="mb-2 text-xs font-medium tracking-[0.2em] text-gold-deep uppercase">{sec.title}</h3>
              <dl className="space-y-2">
                {sec.rows.map((r) => (
                  <div key={r.label} className="grid gap-1 sm:grid-cols-[11rem_1fr] sm:gap-4">
                    <dt className="text-sm text-stone">{r.label}</dt>
                    <dd className="break-words whitespace-pre-line">{r.value?.trim() || "—"}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </details>
      <Link href="/" className="mt-8 inline-block text-sm text-stone underline underline-offset-4 hover:text-ink">
        {S.backHome}
      </Link>
    </div>
  );
}
