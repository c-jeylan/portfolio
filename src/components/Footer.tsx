import { portfolio } from "../data/portfolio";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>
          © {new Date().getFullYear()} {portfolio.name}. Hecho con código y café.
        </span>
        <a href="#top">Volver arriba ↑</a>
      </div>
    </footer>
  );
}
