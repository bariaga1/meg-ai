type SiteNavProps = {
  onOpenMeg?: () => void;
};

const LINKS = [
  { href: "#about", label: "About" },
  { href: "#highlights", label: "Highlights" },
  { href: "#work", label: "Projects" },
  { href: "#resume", label: "Experience" },
  { href: "#contact", label: "Contact" },
] as const;

export function SiteNav({ onOpenMeg }: SiteNavProps) {
  return (
    <nav className="site-nav sticky top-0 z-40" aria-label="Site">
      <div className="site-wrap flex items-center justify-between gap-6 py-4">
        <a href="#top" className="text-[15px] font-semibold tracking-[-0.01em] text-[var(--ink)]">
          Omega Bariagaber
        </a>
        <div className="flex items-center gap-7">
          <ul className="hidden items-center gap-7 text-[15px] md:flex">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="site-nav__link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          {onOpenMeg ? (
            <button type="button" onClick={onOpenMeg} className="btn btn--primary btn--sm">
              Ask Meg
            </button>
          ) : null}
        </div>
      </div>
    </nav>
  );
}
