import { portfolio } from "../data/portfolio";
import { SectionLabel } from "./SectionLabel";

export function Experience() {
  return (
    <section className="section experience" id="experience">
      <div className="container experience-grid">
        <div className="experience-intro">
          <SectionLabel>Trayectoria</SectionLabel>
          <h2 className="section-title" data-reveal>
            Por aquí <span className="text-accent">he pasado.</span>
          </h2>
          <p data-reveal>Un camino corto pero intenso, siempre aprendiendo en el proceso.</p>
        </div>

        <div className="timeline">
          {portfolio.experience.map((item) => (
            <article className="timeline-item" key={item.period} data-reveal>
              <span className="timeline-dot" />
              <span className="timeline-period">{item.period}</span>
              <h3>{item.role}</h3>
              <span className="timeline-company">{item.company}</span>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
