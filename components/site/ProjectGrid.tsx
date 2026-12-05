import type { ReactElement } from "react";
import { SITE_PROJECTS, type SiteProject } from "@/lib/siteProjects";
import { RevealWords } from "@/components/site/RevealWords";

const GITHUB_PROFILE = "https://github.com/bariaga1";

/** Walk-In's door mark, the same one in its site header. */
function WalkInLogo() {
  return (
    <svg className="mock-logo" viewBox="0 0 40 40" fill="none">
      <rect x="2" y="2" width="36" height="36" stroke="currentColor" strokeWidth="2.5" />
      <path d="M14 36 V10 H26 V36" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="miter" />
      <path d="M26 10 L34 14 V36" stroke="currentColor" strokeWidth="2" strokeLinejoin="miter" />
      <circle cx="30.5" cy="24" r="1.2" fill="currentColor" />
    </svg>
  );
}

/** Logos for projects that have one, keyed by project id. */
const PROJECT_LOGOS: Record<string, () => ReactElement> = {
  "walk-in": WalkInLogo,
};

/** Where the project lives, shown in the mock window's address bar. */
function projectAddress(project: SiteProject): string {
  const url = project.liveUrl ?? project.githubUrl;
  if (url) return url.replace(/^https?:\/\//, "");
  return project.status ?? "In progress";
}

/** A drawn header: a phone for mobile apps, a browser window for the rest. */
function ProjectVisual({ project }: { project: SiteProject }) {
  const mobile = project.stack.includes("React Native");
  const Logo = PROJECT_LOGOS[project.id];
  return (
    <div className="project-visual" aria-hidden>
      {mobile ? (
        <div className="mock-phone">
          <span className="mock-phone__notch" />
          <span className="mock-phone__title">{project.title}</span>
          <span className="mock-pill mock-pill--ok">OK to Park</span>
          <span className="mock-pill mock-pill--no">Do Not Park</span>
          <span className="mock-pill mock-pill--maybe">Uncertain</span>
        </div>
      ) : (
        <div className="mock-window">
          <span className="mock-window__bar">
            <i />
            <i />
            <i />
            <span className="mock-window__url">{projectAddress(project)}</span>
          </span>
          <span className="mock-window__body">
            <span className="mock-window__title">
              {Logo ? <Logo /> : null}
              {project.title}
            </span>
            <span className="mock-line w-[82%]" />
            <span className="mock-line w-[64%]" />
            <span className="mock-line w-[72%]" />
          </span>
        </div>
      )}
    </div>
  );
}

function ProjectAction({ project }: { project: SiteProject }) {
  const href = project.liveUrl ?? project.githubUrl;
  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className="btn btn--sm">
        {project.liveUrl ? (project.liveLabel ?? "Live demo") : "View on GitHub"}
      </a>
    );
  }
  return (
    <span className="text-sm italic text-[var(--ink-soft)]">{project.status ?? "Live demo soon"}</span>
  );
}

export function ProjectGrid() {
  return (
    <section id="work" className="site-section scroll-mt-16">
      <div className="site-wrap grid gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12">
        <div className="reveal section-head lg:sticky lg:top-28 lg:self-start">
          <h2>
            <RevealWords text="Featured projects" />
          </h2>
          <p>
            What I&apos;ve been building since October 2025. Demos go up here as
            each one is hosted.
          </p>
          <a href={GITHUB_PROFILE} target="_blank" rel="noreferrer" className="btn mt-6">
            See my GitHub
          </a>
        </div>
        <div className="reveal grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {SITE_PROJECTS.map((project) => (
            <article key={project.id} className="project-card card lift flex flex-col">
              <ProjectVisual project={project} />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-[1.25rem] font-bold leading-tight tracking-[-0.02em] text-[var(--ink)]">
                  {project.title}
                </h3>
                <p className="mt-1 text-[13px] text-[var(--ink-soft)]">{project.stack.join(", ")}</p>
                <p className="mt-3 flex-1 text-[14px] leading-relaxed text-[var(--ink-soft)]">
                  {project.blurb}
                </p>
                <div className="mt-5">
                  <ProjectAction project={project} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
