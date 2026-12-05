"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { CountUp } from "@/components/site/CountUp";
import { SITE_HIGHLIGHTS } from "@/lib/siteContent";
import { RevealWords } from "@/components/site/RevealWords";

/** Box colours in order; the first box is the large feature. */
const TONES = ["tone-pine", "tone-coral", "tone-sun", "tone-mint", "tone-card"];

/** Page order only (Meg's data keeps impact order). The last box runs wide. */
const DISPLAY_ORDER = ["renewals", "implementations", "pipelines", "sentiment-model", "compliance-app"];
const HIGHLIGHTS = [...SITE_HIGHLIGHTS].sort(
  (a, b) => DISPLAY_ORDER.indexOf(a.id) - DISPLAY_ORDER.indexOf(b.id),
);

/** The same springy ease the boxes use in CSS. */
const SPRING = "cubic-bezier(0.32, 0.72, 0, 1)";
const GLIDE_MS = 650;

const STEPS = [
  { key: "challenge", label: "The challenge" },
  { key: "action", label: "What he did" },
  { key: "result", label: "The result" },
] as const;

/**
 * Career highlight boxes. Each opens in place to tell the full story; on
 * wider screens the open box takes a whole row. One box is open at a time.
 */
export function Highlights({ onAskMeg }: { onAskMeg: (question: string, topic: string) => void }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const toggleRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tileRefs = useRef<(HTMLElement | null)[]>([]);

  // Esc closes the open box and puts focus back on its toggle.
  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      toggleRefs.current[openIndex]?.focus();
      setOpenIndex(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openIndex]);

  // Where each box sat before the last toggle, so the change can glide.
  const before = useRef<DOMRect[] | null>(null);

  const toggle = (i: number) => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      before.current = tileRefs.current.map((tile) => tile?.getBoundingClientRect() ?? new DOMRect());
    }
    setOpenIndex(openIndex === i ? null : i);
  };

  // Each box starts at its old size and place and glides into the new grid.
  // The open box is then scrolled into view if the reflow moved it away.
  useLayoutEffect(() => {
    const from = before.current;
    before.current = null;
    const finals = tileRefs.current.map((tile) => tile?.getBoundingClientRect() ?? null);

    if (from) {
      tileRefs.current.forEach((tile, i) => {
        const a = from[i];
        const b = finals[i];
        if (!tile || !a || !b) return;
        const dx = a.left - b.left;
        const dy = a.top - b.top;
        const resized = Math.abs(a.width - b.width) > 1 || Math.abs(a.height - b.height) > 1;
        if (!resized && Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
        tile.animate(
          [
            { transform: `translate(${dx}px, ${dy}px)`, width: `${a.width}px`, height: `${a.height}px` },
            { transform: "none", width: `${b.width}px`, height: `${b.height}px` },
          ],
          { duration: GLIDE_MS, easing: SPRING },
        );
      });
    }

    if (openIndex === null) return;
    const rect = finals[openIndex];
    if (!rect) return;
    const top = 88;
    let delta = 0;
    if (rect.top < top) delta = rect.top - top;
    else if (rect.bottom > window.innerHeight) {
      delta = Math.min(rect.bottom - window.innerHeight + 24, rect.top - top);
    }
    if (Math.abs(delta) < 1) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollBy({ top: delta, behavior: reduce ? "auto" : "smooth" });
  }, [openIndex]);

  return (
    <section id="highlights" className="site-section section-dark scroll-mt-16">
      <div className="reveal site-wrap">
        <div className="section-head">
          <h2>
            <RevealWords text="Career highlights" />
          </h2>
          <p>Open any box for the full story behind the number.</p>
        </div>
        <div className="highlight-grid mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {HIGHLIGHTS.map((item, i) => {
            const feature = i === 0;
            const open = openIndex === i;
            const detailId = `highlight-detail-${i}`;
            return (
              <article
                key={item.id}
                ref={(el) => {
                  tileRefs.current[i] = el;
                }}
                className={`metric-tile card flex flex-col ${TONES[i % TONES.length]} ${
                  feature ? "metric-tile--feature p-7 md:col-span-2" : "p-5"
                } ${feature && !open ? "lg:row-span-2" : ""} ${
                  open ? "is-open md:col-span-2 lg:col-span-3" : "lift"
                }`}
              >
                <button
                  type="button"
                  ref={(el) => {
                    toggleRefs.current[i] = el;
                  }}
                  className="metric-tile__toggle flex flex-1 flex-col text-left"
                  aria-expanded={open}
                  aria-controls={detailId}
                  onClick={() => toggle(i)}
                >
                  <span className="flex w-full items-start justify-between gap-3">
                    <span className="metric-tile__source">{item.source}</span>
                    <span className="metric-tile__more" aria-hidden>
                      {open ? "Close" : "Full story"}
                      <span className="metric-tile__more-icon">+</span>
                    </span>
                  </span>
                  <span
                    className={`metric-tile__figure mt-4 block ${
                      feature ? "text-7xl sm:text-8xl lg:text-[8.5rem]" : "text-5xl"
                    }`}
                  >
                    <CountUp value={item.metric} />
                  </span>
                  <span
                    className={`mt-2 block font-semibold leading-snug ${
                      feature ? "text-xl sm:text-2xl" : "text-[15px]"
                    }`}
                  >
                    {item.unit}
                  </span>
                  {!open ? (
                    <span
                      className={`metric-tile__story mt-3 block leading-relaxed opacity-90 ${
                        feature ? "max-w-md text-[16px] sm:text-[17px]" : "text-[14px]"
                      }`}
                    >
                      {item.story}
                    </span>
                  ) : null}
                </button>

                {feature && item.extras?.length && !open ? (
                  <dl className="metric-tile__extras metric-tile__story mt-6 grid grid-cols-2 gap-5 pt-5 lg:mt-auto">
                    {item.extras.map((extra) => (
                      <div key={extra.unit}>
                        <dt className="sr-only">{extra.unit}</dt>
                        <dd className="metric-tile__figure text-4xl sm:text-5xl">
                          <CountUp value={extra.metric} />
                        </dd>
                        <dd className="mt-2 text-[14px] font-medium leading-snug opacity-90">
                          {extra.unit}
                        </dd>
                      </div>
                    ))}
                  </dl>
                ) : null}

                <div id={detailId} hidden={!open} className="metric-tile__detail">
                  {open ? (
                    <>
                      <ol className="mt-5 grid gap-5 pt-5 md:grid-cols-3">
                        {STEPS.map((step, n) => (
                          <li
                            key={step.key}
                            className="metric-tile__in"
                            style={{ animationDelay: `${120 + n * 80}ms` }}
                          >
                            <p className="metric-tile__step">{step.label}</p>
                            <p className="mt-1.5 text-[15px] leading-relaxed">
                              {item.detail[step.key]}
                            </p>
                          </li>
                        ))}
                      </ol>
                      <div
                        className="metric-tile__in mt-6 flex flex-wrap items-center justify-between gap-4"
                        style={{ animationDelay: "380ms" }}
                      >
                        <ul className="flex flex-wrap gap-2" aria-label="Skills">
                          {item.detail.tags.map((tag) => (
                            <li key={tag} className="metric-tile__tag">
                              {tag}
                            </li>
                          ))}
                        </ul>
                        <button
                          type="button"
                          className="metric-tile__ask"
                          onClick={() => onAskMeg(item.detail.ask, item.id)}
                        >
                          Ask Meg: “{item.detail.ask}”
                        </button>
                      </div>
                    </>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
