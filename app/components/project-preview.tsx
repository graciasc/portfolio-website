import { ArrowUpRight, Globe2 } from "lucide-react";
import { projectImageSize, type Project } from "~/lib/projects";
import { Button } from "./ui/button";

export function ProjectPreview({ project, priority = false }: { project: Project; priority?: boolean }) {
  const { host, pathname } = new URL(project.url);
  const address = pathname === "/" ? host : `${host}${pathname}`;

  return (
    <figure className="project-preview" data-project={project.slug} data-project-preview>
      <a className="preview-link" href={project.url} target="_blank" rel="noreferrer" aria-label={`${address} — Open ${project.title} (new tab)`}>
        <div className="preview-bar">
          <span className="preview-dots" aria-hidden="true"><i /><i /><i /></span>
          <span><Globe2 size={12} aria-hidden="true" /> {address}</span>
          <ArrowUpRight size={15} className="preview-arrow" aria-hidden="true" />
        </div>
        <div className="preview-image">
          <img
            src={project.image}
            alt={project.imageAlt}
            {...projectImageSize}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : undefined}
          />
        </div>
      </a>
    </figure>
  );
}

export function ProjectLink({ project, primary = false }: { project: Project; primary?: boolean }) {
  return (
    <Button asChild variant={primary ? "primary" : "outline"}>
      <a href={project.url} target="_blank" rel="noreferrer" aria-label={`${project.action}: ${project.title} (new tab)`}>
        {project.action} <ArrowUpRight size={17} aria-hidden="true" />
      </a>
    </Button>
  );
}
