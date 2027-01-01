import { ArrowDownRight, ArrowRight } from "lucide-react";
import { useRef } from "react";
import { Link, useLocation } from "react-router";
import { ProjectLink, ProjectPreview } from "~/components/project-preview";
import { SignalGraphic } from "~/components/signal-graphic";
import { Button } from "~/components/ui/button";
import { pageMeta } from "~/lib/metadata";
import { usePageMotion } from "~/lib/page-motion";
import { projectPath, projects } from "~/lib/projects";

export function meta() {
  return pageMeta({
    title: "Gracias Claude — Software Engineer",
    description: "Gracias Claude’s software engineering portfolio. Explore projects in mortgage technology, pickup sports, and local services.",
    path: "/v2",
  });
}

export default function Home() {
  const { key } = useLocation();
  const scope = useRef<HTMLElement>(null);
  usePageMotion(scope);

  return (
    <main id="main-content" tabIndex={-1} className="shell" ref={scope}>
      <div className="scroll-progress" data-scroll-progress aria-hidden="true" />
      <section className="hero" aria-labelledby="home-title">
        <div className="hero-copy">
          <p className="eyebrow hero-kicker" data-intro><i className="status-light" /> Software engineer / Portfolio</p>
          <h1 id="home-title" className="hero-title">
            <span className="hero-line"><span data-intro-line>Gracias</span></span>{" "}
            <span className="hero-line"><span data-intro-line>Claude<span className="hero-period">.</span></span></span>
          </h1>
          <p className="hero-description" data-intro>I build web apps that make complicated things easier to use.</p>
          <div className="button-row" data-intro>
            <Button asChild><Link to="/v2#work">Explore work <ArrowDownRight size={18} aria-hidden="true" /></Link></Button>
            <Button asChild variant="ghost"><Link to="/v2/about">About me <ArrowRight size={17} aria-hidden="true" /></Link></Button>
          </div>
        </div>
        <SignalGraphic />
      </section>
      <section id="work" tabIndex={-1} className="work-section" aria-labelledby="work-title">
        <div className="section-header">
          <div>
            <p className="eyebrow section-kicker">Index / Featured projects</p>
            <h2 id="work-title">Selected work<span>.</span></h2>
          </div>
          <span className="work-count" aria-hidden="true">[ {String(projects.length).padStart(2, "0")} PROJECTS ]</span>
        </div>
        {projects.map((project) => {
          const detailsId = `details-${project.slug}`;
          return (
            <article className="project-row" data-project-row key={project.slug} aria-labelledby={`title-${project.slug}`}>
              <div className="project-copy">
                <p className="eyebrow project-kicker" data-row-copy><span>{project.number}</span> / {project.category}</p>
                <h3 id={`title-${project.slug}`} data-row-copy>{project.title}</h3>
                <p className="project-description" data-row-copy>{project.description}</p>
                <div className="button-row">
                  <Button asChild variant="ghost">
                    <Link
                      id={detailsId}
                      to={projectPath(project.slug)}
                      state={{ projectOrigin: { key, id: detailsId } }}
                      aria-label={`Project details: ${project.title}`}
                    >
                      Project details <ArrowRight size={17} aria-hidden="true" />
                    </Link>
                  </Button>
                  <ProjectLink project={project} />
                </div>
              </div>
              <ProjectPreview project={project} />
            </article>
          );
        })}
      </section>
    </main>
  );
}
