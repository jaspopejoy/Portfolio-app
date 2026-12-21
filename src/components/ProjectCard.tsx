import { Link } from "react-router";
import type { Project } from "../data/projects";
import { ArrowRight } from "lucide-react";

interface ProjectCardProps {
  project: Project;
}

function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card">
      <Link to={`/projects/${project.slug}`} className="project-card__link">
        <div className="project-card__content">
          <span className="project-card__status">{project.status}</span>

          {project.logo && (
            <div className="project-card__logo">
              <img src={project.logo} alt={`${project.title} logo`} />
            </div>
          )}

          <h2>{project.title}</h2>

          <p>{project.summary}</p>

          <div className="project-card__technologies">
            {project.technologies.map((technology) => (
              <span className="technology-tag" key={technology}>
                {technology}
              </span>
            ))}
          </div>

          <span className="project-card__action">
            View Project <ArrowRight size={16} />
          </span>
        </div>
      </Link>
    </article>
  );
}

export default ProjectCard;
