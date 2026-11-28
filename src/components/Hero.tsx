import { portfolio } from "../data/portfolio";
import { ArrowDown, ArrowRight, ArrowUpRight, MapPin, socialIcons } from "./Icons";

export function Hero() {
  const { hero, location, initials, available } = portfolio;

  return (
    <section className="hero" id="top">
      <div className="container hero-inner">
        <div className="hero-copy">
          {available && (
            <div className="badge hero-anim" style={{ animationDelay: "0.05s" }}>
              <span className="pulse-dot" />
              {hero.eyebrow}
            </div>
          )}

          <h1 className="hero-title">
            {hero.lines.map((line, index) => (
              <span
                key={line}
                className={`hero-line${index === hero.highlightIndex ? " is-accent" : ""} hero-anim`}
                style={{ animationDelay: `${0.12 + index * 0.09}s` }}
              >
                {line}
              </span>
            ))}
          </h1>

          <p className="hero-description hero-anim" style={{ animationDelay: "0.45s" }}>
            {hero.description}
          </p>

          <div className="hero-actions hero-anim" style={{ animationDelay: "0.55s" }}>
            <a className="btn btn-primary" href="#projects">
              Ver proyectos <ArrowUpRight size={18} />
            </a>
            <a className="btn btn-ghost" href={`mailto:${portfolio.email}`}>
              Hablemos <ArrowRight size={18} />
            </a>
          </div>

          <div className="hero-meta hero-anim" style={{ animationDelay: "0.65s" }}>
            <span className="hero-location">
              <MapPin size={16} /> {location}
            </span>
            <span className="hero-divider" />
            <span className="hero-scroll">
              <ArrowDown size={15} /> scroll para explorar
            </span>
          </div>
        </div>

        <div className="hero-visual hero-anim" style={{ animationDelay: "0.3s" }} aria-hidden="true">
          <div className="visual-halo" />
          <div className="orbit orbit--outer">
            <span className="satellite satellite--lime" />
          </div>
          <div className="orbit orbit--middle">
            <span className="satellite satellite--violet" />
          </div>
          <div className="orbit orbit--inner">
            <span className="satellite satellite--cyan" />
          </div>
          <div className="core">
            <span>{initials}</span>
          </div>
          <span className="visual-tag visual-tag--top">react / typescript</span>
          <span className="visual-tag visual-tag--bottom">design + code</span>
        </div>
      </div>

      <div className="container hero-socials">
        {portfolio.socials.map((social) => {
          const Icon = socialIcons[social.icon];
          return (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel={social.href.startsWith("http") ? "noreferrer" : undefined}
              aria-label={social.label}
              title={social.label}
            >
              <Icon size={18} />
            </a>
          );
        })}
      </div>
    </section>
  );
}
