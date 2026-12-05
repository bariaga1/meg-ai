"use client";

import { useEffect, useRef } from "react";

/**
 * Highlights scroll past on an ink band: a number and a few words on what
 * it was. The full stories live in the highlight boxes. Scrolling the page
 * gives the band a push (backwards when scrolling up) that eases off, and
 * hovering pauses it so a stat can be read. The list is rendered twice so the loop is
 * seamless; the copy is hidden from screen readers.
 */
const ITEMS = [
  { metric: "$5M+", text: "in at-risk accounts renewed" },
  { metric: "25+", text: "Fortune 100 implementations launched" },
  { metric: "10M+", text: "records through client data pipelines" },
  { metric: "$500K+", text: "in refinery penalties avoided" },
  { metric: "40%", text: "less manual feedback review" },
];

export function Marquee() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const anim = track.getAnimations()[0];
    if (!anim) return;

    let lastY = window.scrollY;
    let push = 1;
    let rate = 1;
    let raf = 0;

    const tick = () => {
      push += (1 - push) * 0.06;
      rate += (push - rate) * 0.2;
      if (Math.abs(rate - 1) < 0.01 && Math.abs(push - 1) < 0.01) {
        anim.playbackRate = 1;
        raf = 0;
        return;
      }
      anim.playbackRate = rate;
      raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const dy = window.scrollY - lastY;
      lastY = window.scrollY;
      push = Math.max(-4, Math.min(6, 1 + dy * 0.12));
      if (!raf) raf = requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      anim.playbackRate = 1;
    };
  }, []);

  return (
    <div className="marquee" role="region" aria-label="Career highlights">
      <div ref={trackRef} className="marquee__track">
        {[0, 1].map((copy) =>
          ITEMS.map((item) => (
            <span
              key={`${copy}-${item.metric}`}
              className="marquee__item"
              aria-hidden={copy === 1 ? true : undefined}
            >
              <span className="marquee__metric">{item.metric}</span>
              <span>{item.text}</span>
              <span className="marquee__star" aria-hidden>
                ✺
              </span>
            </span>
          )),
        )}
      </div>
    </div>
  );
}
