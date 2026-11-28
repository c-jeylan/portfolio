/**
 * TODO: revisa los textos de "experiencia" y "location", que siguen siendo de ejemplo.
 * Este es el único archivo que necesitas editar para personalizar el portfolio.
 */

export type Project = {
  title: string;
  description: string;
  year: string;
  tags: string[];
  accent: string;
  variant: "aurora" | "grid" | "orbit" | "wave";
  previewLabel: string;
  demo: string;
  code: string;
};

export type SkillGroup = {
  title: string;
  icon: "code" | "palette" | "layers";
  description: string;
  items: string[];
};

export type Experience = {
  period: string;
  role: string;
  company: string;
  description: string;
};

export const portfolio = {
  name: "Cristian Jeylan",
  initials: "CJ",
  role: "Ingeniero de Software y Desarrollador Frontend Fullstack",
  location: "Madrid, España · Remoto",
  email: "cristianjcg06@gmail.com",
  available: true,

  hero: {
    eyebrow: "Disponible para nuevos proyectos",
    lines: ["Convierto ideas en", "experiencias que", "dejan huella."],
    highlightIndex: 2,
    description:
      "Construyo interfaces y productos web completos, del frontend al backend. Código limpio, buen rendimiento y detalles que hacen que una aplicación se sienta bien de usar.",
  },

  about: {
    eyebrow: "01 / Sobre mí",
    title: "Código con intención. Diseño con criterio.",
    paragraphs: [
      "Soy un ingeniero de software al que le gusta meterse en los detalles: el ritmo de una animación, la jerarquía de un título, el feedback de un botón. Creo que lo técnico y lo estético no deberían pelearse.",
      "Trabajo de principio a fin: prototipo en Figma, arquitectura en React y despliegue. Me muevo cómodo entre equipos pequeños donde cada decisión cuenta y se nota.",
    ],
    signature: "Un poco de lógica, un poco de locura.",
  },

  stats: [
    { value: "2", label: "Años creando" },
    { value: "0", label: "Proyectos entregados" },
    { value: "12", label: "Tecnologías dominadas" },
    { value: "∞", label: "Ideas por probar" },
  ],

  socials: [
    {
      label: "GitHub",
      href: "https://github.com/c-jeylan",
      icon: "github" as const,
    },
    {
      label: "Email",
      href: "mailto:cristianjcg06@gmail.com",
      icon: "mail" as const,
    },
  ],

  // Añade aquí tus proyectos cuando los tengas; la sección muestra un estado
  // "Próximamente" mientras la lista esté vacía.
  projects: [] as Project[],

  skills: [
    {
      title: "Frontend",
      icon: "code",
      description: "La base de todo lo que construyo.",
      items: [
        "React",
        "TypeScript",
        "Next.js",
        "Astro",
        "Svelte",
        "HTML",
        "CSS / SCSS",
        "Tailwind",
        "Vite",
      ],
    },
    {
      title: "Diseño",
      icon: "palette",
      description: "Cómo se siente, no solo cómo se ve.",
      items: ["Figma", "Design Systems", "Motion", "Accesibilidad", "Prototipado"],
    },
    {
      title: "Herramientas",
      icon: "layers",
      description: "Del primer commit al despliegue.",
      items: ["Git", "Cloudflare", "Vercel", "Testing", "npm", "VS Code"],
    },
  ] satisfies SkillGroup[],

  stackMarquee: [
    "React",
    "TypeScript",
    "Next.js",
    "Astro",
    "Svelte",
    "HTML",
    "CSS",
    "Tailwind",
    "Cloudflare",
    "Figma",
    "Motion",
    "Git",
  ],

  experience: [
    {
      period: "2024 — Actualidad",
      role: "Ingeniero de Software",
      company: "Proyectos propios y freelance",
      description:
        "Desarrollo de aplicaciones web de principio a fin, del frontend al backend. Responsable de la arquitectura, la interfaz y el despliegue.",
    },
    {
      period: "2023 — 2024",
      role: "Desarrollador Frontend",
      company: "Formación y práctica",
      description:
        "Implementación de interfaces web y aprendizaje de herramientas modernas del ecosistema JavaScript.",
    },
    {
      period: "2022 — 2023",
      role: "Primeros pasos",
      company: "Autodidacta",
      description:
        "De las primeras líneas de HTML a los primeros proyectos reales. Aquí empezó la obsesión por los detalles.",
    },
  ] satisfies Experience[],

  contact: {
    eyebrow: "04 / Contacto",
    title: "¿Tenemos algo",
    titleAccent: "que construir?",
    description:
      "Cuéntame qué estás pensando. Te respondo rápido, sin formularios intermedios y sin rodeos.",
    cta: "Escríbeme",
  },
};
