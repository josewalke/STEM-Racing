# Convenciones — STEM Racing Spain

Reboot de https://stemracing.es/. Responde en español salvo que el usuario use otro idioma.

## Forma de trabajar

- Inspecciona la implementación y los patrones relacionados antes de editar.
- Reutiliza lo existente; haz el menor cambio coherente con la tarea.
- Evita refactors ajenos, capas innecesarias y documentación sin necesidad.
- Contenido de la web actual: primero `research/` (no re-scrape salvo petición).
- Commits y deploys solo con autorización explícita del usuario.

## Calidad y seguridad

- No desactives tipos, lint, validación, auth ni tests para ocultar errores.
- Secretos solo en entorno / `.env` ignorados.
- Mantén responsive, semántica HTML y accesibilidad básica.

## Skills y rules

- Rules: `.cursor/rules/`
- Skills: `.cursor/skills/` (también `.agents/skills/` + `skills-lock.json`)
  - Front calidad: `21st`, `21st-ai`, `21st-design-sync`, `21st-registry`, `21st-video`, `react-bits`, `design-taste-frontend`, `frontend-ui-engineering`
  - Ingeniería: `incremental-implementation`, `debugging-and-error-recovery`, `security-and-hardening`, `performance-optimization`
  - SEO / reviews: `seo-*`, `thermos`
  - Contenido viejo: `stemracing-content-archive`
- Checklists: `.cursor/references/`
- Netlify: skills del entorno cuando toque deploy/config
- 21st CLI: `npx @21st-dev/cli login` si hace falta autenticación

## Verificación

Revisa el diff y ejecuta typecheck/lint/build/tests proporcionales al riesgo. No declares éxito sin haberlo ejecutado.
