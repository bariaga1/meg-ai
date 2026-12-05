import { SITE_EMAIL, SITE_LINKEDIN, SITE_RESUME_PDF } from "@/lib/site";
import { RevealWords } from "@/components/site/RevealWords";

export function Contact() {
  return (
    <>
      <section id="contact" className="site-section section-dark scroll-mt-16 pb-20 pt-24">
        <div className="reveal site-wrap">
          <div className="section-head section-head--xl">
            <h2>
              <RevealWords text="Get in touch." />
            </h2>
            <p>
              Email is the fastest way to reach me. I&apos;m open to new roles and
              can start right away.
            </p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={`mailto:${SITE_EMAIL}`} className="btn btn--primary">
              {SITE_EMAIL}
            </a>
            <a href={SITE_LINKEDIN} target="_blank" rel="noreferrer" className="btn">
              LinkedIn
            </a>
            <a href={SITE_RESUME_PDF} target="_blank" rel="noreferrer" className="btn">
              Download resume (PDF)
            </a>
          </div>
        </div>
      </section>
      <footer aria-label="Footer" className="section-dark border-t border-white/10">
        <div className="site-wrap py-7 text-[14px] text-white/70">Omega Bariagaber</div>
      </footer>
    </>
  );
}
