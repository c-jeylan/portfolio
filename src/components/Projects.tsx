import type { CSSProperties } from "react";
import { portfolio } from "../data/portfolio";
import { ArrowRight, ArrowUpRight, Github, Sparkles } from "./Icons";
import { SectionLabel } from "./SectionLabel";

export function Projects() {
  return (
    <section className="section projects" id="projects">
      <div className="container">
        <SectionLabel>02 / Proyectos</SectionLabel>
        <div className="section-heading" data-reveal>
          <h2 className="section-title">
            Trabajos que <span className="text-accent">hablan por sí solos.</span>
          </h2>
          <p>Una selección de ideas llevadas a código. Cada una con su propio carácter.</p>
        </div>

        {portfolio.projects.length === 0 ? (
          <div className="projects-empty" data-reveal>
            <span className="empty-icon">
              <Sparkles size={30} />
            </span>
            <h3>Próximamente</h3>
            <p>
              Todavía no tengo proyectos publicados. Aquí aparecerán los que vaya
              construyendo mientras tanto.
            </p>
            <a className="btn btn-ghost" href="#skills">
              Ver mis skills <ArrowRight size={18} />
            </a>
          </div>
        ) : (
          <div className="projects-grid">
            {portfolio.projects.map((project, index) => (
              <article
                className="project-card"
                key={project.title}
                style={{ "--accent": project.accent } as CSSProperties}
                data-reveal
              >
                <div className={`project-preview preview--${project.variant}`}>
                  <div className="preview-bar">
                    <i />
                    <i />
                    <i />
                  </div>
                  <div className="preview-art">
                    <span className="art-shape art-shape--1" />
                    <span className="art-shape art-shape--2" />
                    <span className="art-shape art-shape--3" />
                    <span className="art-word">{project.previewLabel}</span>
                  </div>
                  <span className="preview-year">{project.year}</span>
                </div>

                <div className="project-body">
                  <div className="project-meta">
                    <span className="project-number">0{index + 1}</span>
                    <span className="project-category">Proyecto seleccionado</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <ul className="tag-list">
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <div className="project-links">
                    <a href={project.demo}>
                      Ver proyecto <ArrowUpRight size={16} />
                    </a>
                    <a href={project.code} aria-label={`Código de ${project.title}`}>
                      <Github size={18} />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
