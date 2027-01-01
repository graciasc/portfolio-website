import { ArrowUpRight, Globe2 } from "lucide-react";
import { projectImageSize, type Project } from "~/lib/projects";
import { Button } from "./ui/button";

export function ProjectPreview({ project, priority = false }: { project: Project; priority?: boolean }) {
  const { host, pathname } = new URL(project.url);
  const address = pathname === "/" ? host : `${host}${pathname}`;

  return (
    <figure className="project-preview" data-project={project.slug} data-project-preview>
      <div className="preview-bar" aria-hidden="true">
        <span className="preview-dots"><i /><i /><i /></span>
        <span><Globe2 size={12} /> {address}</span>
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
