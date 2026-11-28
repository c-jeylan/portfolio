import { portfolio } from "../data/portfolio";
import { Sparkles } from "./Icons";
import { SectionLabel } from "./SectionLabel";

export function About() {
  const { about, stats, name, role } = portfolio;

  return (
    <section className="section about" id="about">
      <div className="container">
        <SectionLabel>{about.eyebrow}</SectionLabel>

        <div className="about-grid">
          <div className="about-copy">
            <h2 className="section-title" data-reveal>
              {about.title}
            </h2>
            {about.paragraphs.map((paragraph) => (
              <p className="about-paragraph" key={paragraph} data-reveal>
                {paragraph}
              </p>
            ))}
            <div className="signature" data-reveal>
              <Sparkles size={18} />
              {about.signature}
            </div>
          </div>

          <div className="about-visual" data-reveal>
            <div className="portrait-stage">
              <div className="portrait-grid" />
              <div className="portrait-orb" />
              <img
                className="portrait-photo"
                src="/cristian.png"
                alt={`Retrato de ${name}`}
              />
              <span className="portrait-chip">
                <span className="pulse-dot" /> Disponible
              </span>
              <span className="portrait-caption">{role}</span>
            </div>
          </div>
        </div>

        <div className="stats-grid" data-reveal>
          {stats.map((stat) => (
            <div className="stat" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
