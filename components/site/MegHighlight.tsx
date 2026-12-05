"use client";

import { MegCharacter, type MegMood } from "@/components/chat/MegCharacter";

type MegHighlightProps = {
  onOpen: () => void;
  megMood: MegMood;
};

export function MegHighlight({ onOpen, megMood }: MegHighlightProps) {
  return (
    <section id="meg" className="scroll-mt-16 pb-16">
      <div className="site-wrap">
        <button
          type="button"
          onClick={onOpen}
          className="meg-band flex w-full flex-col gap-6 px-6 py-7 text-left sm:flex-row sm:items-center sm:justify-between sm:px-9"
        >
          <div className="flex min-w-0 items-center gap-5">
            <span className="hidden sm:block">
              <MegCharacter mood={megMood} trackPointer={false} className="meg--badge" />
            </span>
            <div className="min-w-0">
              <h2 className="text-[1.375rem] font-semibold tracking-[-0.015em] text-[var(--ink)]">
                Have a question? Ask Meg.
              </h2>
              <p className="mt-1.5 max-w-xl text-[15px] leading-relaxed text-[var(--ink-soft)]">
                Meg has read my resume and project notes. Ask her about a role, a
                skill, or any number on this page. If she doesn&apos;t know,
                she&apos;ll give you my email.
              </p>
            </div>
          </div>
          <span className="btn btn--primary shrink-0 self-start sm:self-center">Start a chat</span>
        </button>
      </div>
    </section>
  );
}
