import { portfolio } from "../data/portfolio";

export function Marquee() {
  return (
    <div className="marquee" aria-label="Tecnologías y herramientas">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div className="marquee-group" key={copy} aria-hidden={copy === 1}>
            {portfolio.stackMarquee.map((item) => (
              <span className="marquee-item" key={item}>
                {item}
                <i>✦</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
