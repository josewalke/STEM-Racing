/** Prefija `import.meta.env.BASE_URL` (p. ej. `/STEM-Racing/` en GitHub Pages). */
export function assetUrl(path: string): string {
  const clean = path.replace(/^\//, "");
  return `${import.meta.env.BASE_URL}${clean}`;
}
