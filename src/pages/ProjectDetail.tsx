import { Link, useParams } from "react-router";
import { Code2, Globe } from "lucide-react";
import { projects } from "../data/projects";

function FeatureStatusLabel({ status }: { status: string }) {
  return (
    <span
      className={`feature-status feature-status--${status.toLowerCase().replace(" ", "-")}`}
    >
      {status}
    </span>
  );
}

function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <section className="project-detail">
        <h1>Project not found</h1>
        <p>We couldn't find the project you're looking for.</p>
        <Link to="/projects">Return to Projects</Link>
      </section>
    );
  }

  return (
    <section className="project-detail">
      <h1 className="visually-hidden">{project.title}</h1>

      {project.wordmark ? (
        <>
          <h1 className="visually-hidden">{project.title}</h1>

          <div className="project-detail__wordmark">
            <img src={project.wordmark} alt={`${project.title} wordmark`} />
          </div>
        </>
      ) : (
        <h1>{project.title}</h1>
      )}

      <p className="project-detail__summary">{project.summary}</p>

      <span
        className={`project-detail__status project-detail__status--${project.status.toLowerCase().replace(" ", "-")}`}
      >
        {project.status}
      </span>

      {(project.githubUrl || project.liveUrl) && (
        <div className="project-detail__links">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-detail__link"
            >
              <Code2 size={18} />
              <span>View Source</span>
            </a>
          )}

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-detail__link"
            >
              <Globe size={18} />
              <span>Live Demo</span>
            </a>
          )}
        </div>
      )}

      <div className="project-detail__technologies">
        <h2>Technologies</h2>

        <ul className="technology-list">
          {project.technologies.map((technology) => (
            <li className="technology-tag" key={technology}>
              {technology}
            </li>
          ))}
        </ul>
      </div>

      {project.caseStudy && (
        <div className="project-case-study">
          <section className="project-case-study__section">
            <h2>Project Overview</h2>
            <p>{project.caseStudy.overview}</p>
          </section>

          {project.caseStudy.context && (
            <section className="project-case-study__section">
              <h2>Project Context</h2>
              <p>{project.caseStudy.context}</p>
            </section>
          )}
          <section className="project-case-study__section">
            <h2>The Problem</h2>
            <p>{project.caseStudy.problem}</p>
          </section>

          <section className="project-case-study__section">
            <h2>Key Features</h2>

            <div className="project-features">
              {project.caseStudy.features.map((feature) => (
                <article className="project-feature" key={feature.title}>
                  <div className="project-feature__header">
                    <h3>{feature.title}</h3>
                    <FeatureStatusLabel status={feature.status} />
                  </div>

                  <p>{feature.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="project-case-study__section">
            <h2>Technical Architecture</h2>

            <p>{project.caseStudy.architecture}</p>

            <div className="architecture-layers">
              {project.caseStudy.architectureLayers.map((layer) => (
                <article className="architecture-layer" key={layer.name}>
                  <h3>{layer.name}</h3>

                  <div className="architecture-layer__technologies">
                    {layer.technologies.map((technology) => (
                      <span className="technology-tag" key={technology}>
                        {technology}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="project-case-study__section">
            <h2>Development Progress</h2>

            <div className="development-progress">
              <span className="development-progress__status">
                In Active Development
              </span>

              <p>{project.caseStudy.developmentProgress}</p>
            </div>
          </section>
        </div>
      )}
    </section>
  );
}

export default ProjectDetail;
