import type { FormEvent } from "react";
import { portfolio } from "../data/portfolio";
import { ArrowUpRight, Send, socialIcons } from "./Icons";
import { SectionLabel } from "./SectionLabel";

export function Contact() {
  const { contact, email } = portfolio;

  function sendEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const from = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = `Nuevo proyecto — ${name || "Contacto desde el portfolio"}`;
    const body = `Hola Cristian,\n\n${message}\n\n— ${name}\nEmail: ${from}`;

    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <section className="section contact" id="contact">
      <div className="contact-glow" aria-hidden="true" />
      <div className="container contact-inner">
        <SectionLabel>{contact.eyebrow}</SectionLabel>

        <h2 className="contact-title" data-reveal>
          {contact.title}
          <br />
          <span className="text-accent">{contact.titleAccent}</span>
        </h2>

        <p className="contact-description" data-reveal>
          {contact.description}
        </p>

        <form className="contact-form" onSubmit={sendEmail} data-reveal>
          <div className="form-row">
            <label className="form-field">
              <span>Tu nombre</span>
              <input name="name" type="text" required placeholder="Cómo te llamas" />
            </label>
            <label className="form-field">
              <span>Tu email</span>
              <input name="email" type="email" required placeholder="tu@email.com" />
            </label>
          </div>
          <label className="form-field">
            <span>Tu mensaje</span>
            <textarea
              name="message"
              rows={5}
              required
              placeholder="Cuéntame qué necesitas y hablamos…"
            />
          </label>
          <div className="form-actions">
            <button className="btn btn-primary btn-large" type="submit">
              <Send size={18} /> Enviar mensaje <ArrowUpRight size={18} />
            </button>
            <p className="form-hint">
              Se abrirá tu aplicación de correo con el mensaje ya preparado.
            </p>
          </div>
        </form>

        <div className="contact-socials" data-reveal>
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
                <Icon size={20} />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
