"use client";

import Image from "next/image";
import { useRef, type PointerEvent, type RefObject } from "react";
import { SITE_LINKEDIN, SITE_RESUME_PDF } from "@/lib/site";

type HeroProps = {
  onOpenMeg: () => void;
  /** Lets the shell know when the hero scrolls out of view (Meg's greeting follows it). */
  sectionRef?: RefObject<HTMLElement | null>;
};

export function Hero({ onOpenMeg, sectionRef }: HeroProps) {
  const photoRef = useRef<HTMLDivElement>(null);

  /** The photo leans toward the mouse while the picture inside drifts the other way. */
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = photoRef.current;
    if (!el || e.pointerType !== "mouse") return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", ((e.clientX - rect.left) / rect.width - 0.5).toFixed(3));
    el.style.setProperty("--my", ((e.clientY - rect.top) / rect.height - 0.5).toFixed(3));
  };
  const onPointerLeave = () => {
    photoRef.current?.style.setProperty("--mx", "0");
    photoRef.current?.style.setProperty("--my", "0");
  };

  return (
    <section ref={sectionRef} id="top" className="scroll-mt-20 pb-24 pt-14 sm:pt-20">
      <div className="site-wrap grid items-center gap-16 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div>
          <h1 className="hero-title" aria-label="Omega Bariagaber">
            {["Omega", "Bariagaber"].map((word, i) => (
              <span key={word} className="hero-word" aria-hidden>
                <span style={{ animationDelay: `${120 + i * 90}ms` }}>{word}</span>
              </span>
            ))}
          </h1>
          <p className="hero-role mt-6 max-w-[32rem]">
            Technical implementation leader in applied AI and data integration.
          </p>
          <p className="prose-body mt-5 max-w-[30rem]">
            Ten years of turning what clients need into working software, from
            Fortune 100 rollouts to AI tools I build myself.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <button type="button" onClick={onOpenMeg} className="btn btn--primary">
              Ask Meg about my work
            </button>
            <a href={SITE_RESUME_PDF} target="_blank" rel="noreferrer" className="btn">
              Download resume (PDF)
            </a>
            <a href={SITE_LINKEDIN} target="_blank" rel="noreferrer" className="btn">
              LinkedIn
            </a>
          </div>
        </div>

        <div
          ref={photoRef}
          className="hero-photo"
          onPointerMove={onPointerMove}
          onPointerLeave={onPointerLeave}
        >
          <figure className="hero-photo__frame">
            <Image
              src="/images/omega.jpg"
              width={899}
              height={1200}
              priority
              sizes="(min-width: 768px) 352px, 74vw"
              alt="Omega smiling in a navy suit, white shirt and red tie"
              className="hero-photo__img block h-auto w-full"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
