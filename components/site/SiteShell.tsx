"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useMegChat } from "@/components/chat/useMegChat";
import { About } from "@/components/site/About";
import { Contact } from "@/components/site/Contact";
import { Experience } from "@/components/site/Experience";
import { Hero } from "@/components/site/Hero";
import { Highlights } from "@/components/site/Highlights";
import { Marquee } from "@/components/site/Marquee";
import { MegHighlight } from "@/components/site/MegHighlight";
import { MegPanel } from "@/components/site/MegPanel";
import { ProjectGrid } from "@/components/site/ProjectGrid";
import { SiteNav } from "@/components/site/SiteNav";

/**
 * Page background per section, keyed by section id. Soft tints of the
 * palette a few steps apart, so the shift is felt more than seen.
 */
const SECTION_TONES: Record<string, string> = {
  top: "#f4f3ee", // stone
  about: "#f8ede7", // blush
  highlights: "#f7f0da", // butter (the section itself is dark)
  work: "#f7ebe3", // peach
  resume: "#edf1e8", // sage
  meg: "#e6f0eb", // mint, next to the Meg band
  contact: "#f4f3ee", // stone (the section itself is dark)
};

/** Fades the page background to the tone of whichever section crosses mid-screen. */
function useScrollTone(root: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const style = document.documentElement.style;
    // A thin band across the middle of the viewport decides the current section.
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const tone = SECTION_TONES[entry.target.id];
          if (entry.isIntersecting && tone) style.setProperty("--bg", tone);
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    el.querySelectorAll("section[id]").forEach((section) => io.observe(section));
    return () => {
      io.disconnect();
      style.removeProperty("--bg");
    };
  }, [root]);
}

/** True while the hero is on screen. Starts true so nothing flashes on load. */
function useInView(target: React.RefObject<HTMLElement | null>) {
  const [inView, setInView] = useState(true);
  useEffect(() => {
    const el = target.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry?.isIntersecting ?? true), {
      // Count it as gone once most of it has scrolled under the sticky nav.
      threshold: 0.25,
    });
    io.observe(el);
    return () => io.disconnect();
  }, [target]);
  return inView;
}

export function SiteShell() {
  const [megOpen, setMegOpen] = useState(false);
  // Owned here, not in the panel, so closing Meg keeps the conversation.
  const chat = useMegChat();
  const shellRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const heroVisible = useInView(heroRef);

  useScrollTone(shellRef);

  const openMeg = useCallback(() => setMegOpen(true), []);
  const closeMeg = useCallback(() => setMegOpen(false), []);
  /** Opens Meg and sends a question for her, e.g. from a highlight row. */
  const askMeg = (question: string, topic: string) => {
    setMegOpen(true);
    void chat.send(question, topic);
  };

  useEffect(() => {
    if (!megOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMeg();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [megOpen, closeMeg]);

  return (
    <div ref={shellRef} className="site-shell min-h-[100dvh]">
      <SiteNav onOpenMeg={openMeg} />
      <main>
        <Hero onOpenMeg={openMeg} sectionRef={heroRef} />
        <Marquee />
        <About />
        <Highlights onAskMeg={askMeg} />
        <ProjectGrid />
        <Experience />
        <MegHighlight onOpen={openMeg} megMood={chat.mood} />
        <Contact />
      </main>
      <MegPanel
        open={megOpen}
        // Meg says hello from the corner while the hero is on screen.
        greet={heroVisible}
        chat={chat}
        onOpen={openMeg}
        onClose={closeMeg}
      />
    </div>
  );
}
