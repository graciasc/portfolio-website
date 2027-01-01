import { ArrowLeft, ArrowUpRight, Link2 } from "lucide-react";
import { useRef, useState } from "react";
import { Link } from "react-router";
import { ProjectLink, ProjectPreview } from "~/components/project-preview";
import { Button } from "~/components/ui/button";
import { pageMeta } from "~/lib/metadata";
import { usePageMotion } from "~/lib/page-motion";
import { projectImageSize, projectPath, projects, type Project } from "~/lib/projects";
import type { Route } from "./+types/project";

export function loader({ params }: Route.LoaderArgs) {
  const project = projects.find((entry) => entry.slug === params.slug);
  if (!project) throw new Response("Project not found", { status: 404 });
  return project;
}

export function meta({ loaderData }: Route.MetaArgs) {
  if (!loaderData) return [];
  return pageMeta({
    title: `${loaderData.title} | Gracias Claude`,
    description: loaderData.description,
    path: projectPath(loaderData.slug),
    image: { src: loaderData.image, alt: loaderData.imageAlt, ...projectImageSize },
  });
}

function CopyLink() {
  const [message, setMessage] = useState("");

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setMessage("Link copied.");
    } catch {
      setMessage("Copy the URL from your address bar.");
    }
  }

  return (
    <div className="copy-link">
      <Button variant="outline" onClick={copyLink}><Link2 size={17} aria-hidden="true" /> Copy link</Button>
      <span className="copy-status" role="status">{message}</span>
    </div>
  );
}

function ProjectDetail({ project }: { project: Project }) {
  const scope = useRef<HTMLElement>(null);
  usePageMotion(scope);

  return (
    <main id="main-content" tabIndex={-1} className="shell inner-page project-detail" ref={scope}>
      <Link className="back-link" to="/v2#work"><ArrowLeft size={16} aria-hidden="true" /> Selected work</Link>
      <header className="detail-header">
        <p className="eyebrow section-kicker" data-intro>Project {project.number} / {project.category}</p>
        <h1 data-intro>{project.title}<span>.</span></h1>
        <p className="page-lede" data-intro>{project.description}</p>
        <div className="button-row"><ProjectLink project={project} primary /><CopyLink /></div>
      </header>
      <ProjectPreview project={project} priority />
      <section className="project-features" aria-labelledby="features-title">
        <h2 id="features-title">What it does</h2>
        <ul>
          {project.features.map((feature) => <li key={feature}><ArrowUpRight size={18} aria-hidden="true" /> {feature}</li>)}
        </ul>
        {"note" in project ? <p className="project-note">{project.note}</p> : null}
      </section>
    </main>
  );
}

export default function ProjectRoute({ loaderData }: Route.ComponentProps) {
  return <ProjectDetail key={loaderData.slug} project={loaderData} />;
}
