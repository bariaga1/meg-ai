import { SITE_RESUME_PDF } from "@/lib/site";
import { SITE_EXPERIENCE } from "@/lib/siteContent";
import { RevealWords } from "@/components/site/RevealWords";

export function Experience() {
  return (
    <section id="resume" className="site-section scroll-mt-16">
      <div className="site-wrap">
        <div className="reveal section-head flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2>
              <RevealWords text="Experience" />
            </h2>
            <p>
              More than 10 years working across a variety of domains.
            </p>
          </div>
          <a href={SITE_RESUME_PDF} target="_blank" rel="noreferrer" className="btn shrink-0 self-start sm:self-auto">
            Download resume (PDF)
          </a>
        </div>

        <div className="timeline mt-12 space-y-12">
          {SITE_EXPERIENCE.map((role) => (
            <article
              key={role.company + role.dates}
              className="timeline__item reveal grid gap-3 sm:grid-cols-[10.5rem_minmax(0,1fr)] sm:gap-16"
            >
              <div className="self-start">
                <p className="date-pill tnum">{role.dates}</p>
                <p className="mt-2 hidden pl-1 text-[13px] text-[var(--ink-soft)] sm:block">
                  {role.location}
                </p>
              </div>
              <div className="card timeline__card p-6">
                <h3 className="text-[1.5rem] font-bold leading-tight tracking-[-0.02em] text-[var(--ink)]">
                  {role.company}
                </h3>
                <p className="mt-1 text-[15px] font-semibold text-[var(--accent)]">
                  {role.title}
                  <span className="font-normal text-[var(--ink-soft)] sm:hidden">, {role.location}</span>
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink-soft)]">
                  {role.summary}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {role.bullets.map((bullet) => (
                    <li
                      key={bullet.lead}
                      className="flex gap-3 text-[15px] leading-relaxed text-[var(--ink-soft)]"
                    >
                      <span className="diamond" aria-hidden />
                      <span>
                        <strong className="font-semibold text-[var(--ink)]">{bullet.lead}</strong>{" "}
                        {bullet.body}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
