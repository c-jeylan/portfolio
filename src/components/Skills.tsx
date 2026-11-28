import { portfolio } from "../data/portfolio";
import { skillIcons } from "./Icons";
import { SectionLabel } from "./SectionLabel";

export function Skills() {
  return (
    <section className="section skills" id="skills">
      <div className="container">
        <SectionLabel>03 / Toolkit</SectionLabel>
        <div className="section-heading" data-reveal>
          <h2 className="section-title">
            Lo que tengo <span className="text-accent">en la mochila.</span>
          </h2>
          <p>Herramientas que uso de verdad, elegidas por lo que resuelven y no por moda.</p>
        </div>

        <div className="skills-grid">
          {portfolio.skills.map((group) => {
            const Icon = skillIcons[group.icon];
            return (
              <article className="skill-card" key={group.title} data-reveal>
                <span className="skill-icon">
                  <Icon size={24} />
                </span>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <ul className="skill-list">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
