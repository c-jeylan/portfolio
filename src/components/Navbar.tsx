import { useEffect, useState } from "react";
import { portfolio } from "../data/portfolio";
import { ArrowUpRight, Close, Menu } from "./Icons";

const links = [
  { label: "Sobre mí", href: "#about" },
  { label: "Proyectos", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Trayectoria", href: "#experience" },
];

const sectionIds = ["top", ...links.map((link) => link.href.slice(1)), "contact"];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("top");

  useEffect(() => {
    const update = () => {
      const line = Math.min(140, window.innerHeight * 0.3);
      let current = "top";

      sectionIds.forEach((id) => {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= line) {
          current = id;
        }
      });

      const atBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      if (atBottom) current = sectionIds[sectionIds.length - 1];

      setActive(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a className="brand" href="#top" onClick={() => setOpen(false)}>
          <span className="brand-mark">{portfolio.initials}</span>
          <span className="brand-text">
            {portfolio.name}
            <small>{portfolio.role}</small>
          </span>
        </a>

        <nav
          id="nav-links"
          className={`nav-links${open ? " is-open" : ""}`}
          aria-label="Navegación principal"
        >
          {links.map((link) => {
            const id = link.href.slice(1);
            const isActive = active === id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={isActive ? "is-active" : undefined}
                aria-current={isActive ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            );
          })}
          <a
            className={`nav-cta${active === "contact" ? " is-active" : ""}`}
            href={`mailto:${portfolio.email}`}
            aria-current={active === "contact" ? "page" : undefined}
          >
            Hablemos <ArrowUpRight size={16} />
          </a>
        </nav>

        <button
          className="nav-toggle"
          type="button"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <Close size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}
