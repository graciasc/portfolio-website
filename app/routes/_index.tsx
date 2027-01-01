import { ArrowDownRight, ArrowRight, Atom, Code, Layers, Route, Spline, Terminal } from "lucide-react";
import { useRef } from "react";
import { Link, useLocation } from "react-router";
import { ProjectLink, ProjectPreview } from "~/components/project-preview";
import { Button } from "~/components/ui/button";
import { WorkbenchGraphic } from "~/components/workbench-graphic";
import { pageMeta } from "~/lib/metadata";
import { usePageMotion } from "~/lib/page-motion";
import { projectPath, projects } from "~/lib/projects";

const toolkit = [
  { name: "TypeScript", Icon: Code },
  { name: "React", Icon: Atom },
  { name: "React Router", Icon: Route },
  { name: "Node.js", Icon: Terminal },
  { name: "CSS", Icon: Layers },
  { name: "GSAP", Icon: Spline },
];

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
          <p className="eyebrow hero-kicker" data-intro><i aria-hidden="true" /> Software engineer / Portfolio</p>
          <h1 id="home-title" className="hero-title">
            <span className="hero-line" data-intro-line>Software for</span>{" "}
            <span className="hero-line hero-accent" data-intro-line>real life.</span>
          </h1>
          <p className="hero-description" data-intro>I’m Gracias Claude. I build web apps that make everyday things easier, from comparing mortgages to finding a pickup game.</p>
          <div className="button-row" data-intro>
            <Button asChild><Link to="/v2#work">Explore work <ArrowDownRight size={18} aria-hidden="true" /></Link></Button>
            <Button asChild variant="ghost"><Link to="/v2/about">About me <ArrowRight size={17} aria-hidden="true" /></Link></Button>
          </div>
        </div>
        <WorkbenchGraphic />
      </section>
      <section className="toolkit-strip" aria-labelledby="toolkit-title">
        <h2 className="eyebrow" id="toolkit-title">My toolkit</h2>
        <ul>{toolkit.map(({ name, Icon }) => (
          <li key={name}><Icon size={17} aria-hidden="true" /> {name}</li>
        ))}</ul>
      </section>
      <section id="work" tabIndex={-1} className="work-section" aria-labelledby="work-title">
        <div className="section-header">
          <div>
            <p className="eyebrow section-kicker">01 / Project index</p>
            <h2 id="work-title">Selected work<span>.</span></h2>
          </div>
          <span className="work-count eyebrow">{String(projects.length).padStart(2, "0")} projects</span>
        </div>
        <div className="project-grid">
          {projects.map((project) => {
            const detailsId = `details-${project.slug}`;
            return (
              <article className="project-card" data-project-card key={project.slug} aria-labelledby={`title-${project.slug}`}>
                <ProjectPreview project={project} />
                <div className="project-copy">
                  <p className="eyebrow project-kicker" data-project-copy>{project.category}<span>/{project.number}</span></p>
                  <h3 id={`title-${project.slug}`} data-project-copy>{project.title}</h3>
                  <p className="project-description" data-project-copy>{project.description}</p>
                  <div className="button-row project-actions">
                    <Button asChild variant="ghost" className="project-details-link">
                      <Link
                        id={detailsId}
                        to={projectPath(project.slug)}
                        state={{ projectOrigin: { key, id: detailsId } }}
                        aria-label={`Project details: ${project.title}`}
                      >
                        Project details <ArrowRight size={16} aria-hidden="true" />
                      </Link>
                    </Button>
                    <ProjectLink project={project} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </main>
  );
}
