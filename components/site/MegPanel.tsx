"use client";

import { MegChat } from "@/components/chat/MegChat";
import { MegCharacter } from "@/components/chat/MegCharacter";
import type { MegChatState } from "@/components/chat/useMegChat";

type MegPanelProps = {
  open: boolean;
  /** Shows Meg's hello bubble beside the corner launcher (while the hero is on screen). */
  greet: boolean;
  chat: MegChatState;
  onOpen: () => void;
  onClose: () => void;
};

export function MegPanel({ open, greet, chat, onOpen, onClose }: MegPanelProps) {
  const launcherVisible = !open;
  const greeting = greet && launcherVisible;

  return (
    <>
      {/* Always mounted so they can animate in and out instead of popping. */}
      <button
        type="button"
        className={`site-meg-greet ${greeting ? "is-visible" : ""}`}
        onClick={onOpen}
        aria-hidden
        tabIndex={-1}
      >
        Hi, I&apos;m Meg! Ask me anything about Omega&apos;s work.
      </button>
      <button
        type="button"
        className={`site-meg-fab ${launcherVisible ? "is-visible" : ""}`}
        onClick={onOpen}
        aria-label={chat.mood === "idle" ? "Open Meg" : "Open Meg (replying)"}
        aria-hidden={!launcherVisible}
        tabIndex={launcherVisible ? 0 : -1}
      >
        <MegCharacter mood={chat.mood} trackPointer={false} className="meg--fab" />
      </button>

      {open ? (
        <div className="site-meg-overlay" role="dialog" aria-modal="true" aria-label="Chat with Meg">
          <button
            type="button"
            className="site-meg-overlay__backdrop"
            aria-label="Close Meg"
            onClick={onClose}
          />
          <div className="site-meg-overlay__shell">
            <div className="site-meg-overlay__mascot" aria-hidden>
              <MegCharacter mood={chat.mood} className="meg--panel" />
            </div>
            <div className="site-meg-overlay__panel">
              <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[var(--line)] px-5 py-4">
                <div>
                  <p className="text-lg font-semibold leading-tight text-[var(--ink)]">Meg</p>
                  <p className="text-[13px] text-[var(--ink-soft)]">Omega&apos;s resume guide</p>
                </div>
                <button type="button" onClick={onClose} className="btn btn--sm">
                  Minimize
                </button>
              </div>
              <div className="site-meg-overlay__chat">
                <MegChat chat={chat} />
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
