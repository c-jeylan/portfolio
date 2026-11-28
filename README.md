# Portfolio — React + TypeScript

Portfolio personal con Vite, React 19 y TypeScript. Diseño oscuro editorial con acentos neón, animaciones, Marquesina, bento grid de proyectos y responsive completo.

## Arrancar

```powershell
npm.cmd install
npm.cmd run dev
```

Abre la URL que muestra Vite (normalmente `http://localhost:5173`).

Para comprobar que todo compila:

```powershell
npm.cmd run build
```

> Nota: en esta máquina `npm.ps1` está bloqueado por la política de ejecución de PowerShell, por eso se usa `npm.cmd`. Si abres una terminal nueva también puedes cambiar la política con `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.

## Personalizar todo el contenido

**Edita solo `src/data/portfolio.ts`.** Ahí están el nombre, el email, los textos, proyectos, skills, experiencia y redes sociales. Todos los valores son placeholders de ejemplo; reemplázalos por los tuyos.

También cambia:

- `index.html` → título y meta descripción.
- `public/favicon.svg` → las iniciales `CJ` y los colores.
- `public/cristian.png` → tu foto (la tarjeta de "Sobre mí" la usa directamente).
- En `src/data/portfolio.ts`, `projects: []` muestra el estado "Próximamente". Añade objetos ahí cuando tengas proyectos reales.

El formulario de contacto no tiene backend: al enviarlo abre la app de correo del visitante con el mensaje preparado para `cristianjcg06@gmail.com`. Si quieres envío real desde la web, conecta un servicio como Formspree más adelante.
- `src/styles.css` → variables de color en `:root` (`--accent`, `--accent-2`, `--accent-3`) si quieres otra paleta.

## Estructura

```
src/
  App.tsx                 composición de secciones + fondo animado
  styles.css              todo el diseño y las animaciones
  data/portfolio.ts       TODO el contenido editable
  hooks/useReveal.ts      aparición de secciones al hacer scroll
  components/
    Navbar, Hero, Marquee, About, Projects, Skills, Experience, Contact, Footer, Icons, SectionLabel
```

## Accesibilidad y detalles

- Navegación con `aria-*` y menú móvil.
- Imágenes decorativas marcadas como `aria-hidden`.
- Enlaces externos con `rel="noreferrer"`.
- `prefers-reduced-motion` respetado.
- Formulario de contacto con validación nativa y `mailto:` preparado.
