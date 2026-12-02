import type { Project } from "@/lib/data";
import { ArrowUpRight, ChevronDown, Github } from "@/components/icons";

const categoryLabels: Record<Project["category"], string> = {
  fullstack: "Full-stack",
  software: "Software",
  excel: "Excel",
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card" data-reveal>
      <div className={`project-cover project-cover--${project.category}`}>
        <span className="project-cover__mark" aria-hidden="true">
          {project.shortName}
        </span>
        <span className="project-cover__label">{categoryLabels[project.category]}</span>
        <span className="project-cover__status">{project.status}</span>
      </div>

      <div className="project-body">
        <div className="project-kicker-row">
          <p className="eyebrow">{project.kicker}</p>
          <span className="project-period">{project.period}</span>
        </div>

        <h3>{project.name}</h3>
        <p className="project-role">{project.role}</p>
        <p className="project-description">{project.description}</p>

        <ul className="tag-list" aria-label={`Tecnologías de ${project.name}`}>
          {project.technologies.map((technology) => (
            <li key={technology} className="tag">
              {technology}
            </li>
          ))}
        </ul>

        <details className="project-details">
          <summary>
            <span>Ver ficha</span>
            <ChevronDown className="size-4" />
          </summary>
          <ul className="detail-list">
            {project.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
          {project.note ? <p className="project-note">{project.note}</p> : null}
        </details>

        <div className="project-links">
          {project.links.length > 0 ? (
            project.links.map((link) => (
              <a
                key={`${project.slug}-${link.href}`}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                {link.kind === "repo" ? (
                  <Github className="size-4" />
                ) : (
                  <ArrowUpRight className="size-4" />
                )}
                {link.label}
              </a>
            ))
          ) : (
            <span className="project-note">Sin enlace público</span>
          )}
        </div>
      </div>
    </article>
  );
}
