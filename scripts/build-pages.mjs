// Compila el sitio como exportación estática lista para GitHub Pages.
// Uso:  node scripts/build-pages.mjs [/nombre-del-repositorio]
//   o   SITE_BASE_PATH=/nombre-del-repositorio SITE_URL=https://usuario.github.io/nombre-del-repositorio node scripts/build-pages.mjs
// Resultado en ./out: páginas por idioma, 404.html, .nojekyll y un index.html raíz que elige el idioma.
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { existsSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const OUT = join(ROOT, 'out');

const basePath = (process.argv[2] ?? process.env.SITE_BASE_PATH ?? '').trim();
const siteUrl = (process.env.SITE_URL ?? '').trim();

if (!siteUrl) {
  console.warn('[build-pages] SITE_URL no está definida: las URL canónicas apuntarán a http://localhost:3300. Definila para publicar.');
}

// Limpia la salida anterior para no publicar archivos viejos.
rmSync(OUT, { recursive: true, force: true });

const nextBin = require.resolve('next/dist/bin/next');
const build = spawnSync(process.execPath, [nextBin, 'build'], {
  cwd: ROOT,
  stdio: 'inherit',
  env: {
    ...process.env,
    NEXT_EXPORT: '1',
    SITE_BASE_PATH: basePath,
    ...(siteUrl ? { NEXT_PUBLIC_SITE_URL: siteUrl } : {}),
    NEXT_TELEMETRY_DISABLED: '1',
  },
});
if (build.status !== 0) {
  console.error('[build-pages] la compilación falló (código %s)', build.status);
  process.exit(build.status ?? 1);
}
if (!existsSync(join(OUT, 'es', 'index.html')) || !existsSync(join(OUT, 'en', 'index.html'))) {
  console.error('[build-pages] falta out/es/index.html o out/en/index.html: la exportación no generó las páginas esperadas.');
  process.exit(1);
}

// El 404 propio depende de un flag experimental de Next (ADR-009). Si una actualización lo cambia o lo ignora,
// Next vuelve en silencio a su 404 por defecto (sin marca y en inglés): mejor que el build falle y se note.
const notFoundPath = join(OUT, '404.html');
if (!existsSync(notFoundPath) || !readFileSync(notFoundPath, 'utf8').includes('class="nf-code"')) {
  console.error('[build-pages] out/404.html no es la página propia (falta class="nf-code"). Revisá experimental.globalNotFound en next.config.ts y el ADR-009.');
  process.exit(1);
}

// Next 16.5.3 en Windows escribe los payloads de prefetch como carpetas (en/__next.$d$locale/__PAGE__.txt)
// porque convierte "/" en "." pero no "\". El cliente los pide planos (en/__next.$d$locale.__PAGE__.txt) y,
// al no encontrarlos, la navegación entre páginas falla. Se aplanan aquí; en Linux no hay carpetas y no hace nada.
function flattenSegmentDirs(dir) {
  let moved = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (!entry.isDirectory()) continue;
    if (entry.name === '_next') continue; // los assets compilados no se tocan
    if (entry.name.startsWith('__next.')) {
      const collect = (current, parts) => {
        for (const child of readdirSync(current, { withFileTypes: true })) {
          if (child.isDirectory()) collect(join(current, child.name), [...parts, child.name]);
          else {
            const flatName = [entry.name, ...parts, child.name].join('.');
            renameSync(join(current, child.name), join(dir, flatName));
            moved += 1;
          }
        }
      };
      collect(full, []);
      rmSync(full, { recursive: true, force: true });
    } else {
      moved += flattenSegmentDirs(full);
    }
  }
  return moved;
}
const flattened = flattenSegmentDirs(OUT);
if (flattened > 0) console.log('[build-pages] aplanados %d archivos de payload (defecto de Next en Windows)', flattened);

// Sin esto, GitHub Pages (Jekyll) ignora las carpetas que empiezan con "_", como _next.
writeFileSync(join(OUT, '.nojekyll'), '');

// Raíz: el servidor ya no puede redirigir, así que lo hace el navegador.
// Rutas relativas ("es/", "en/") para que funcione bajo cualquier subruta.
const rootHtml = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark">
<title>Luciano Fritschy</title>
<noscript><meta http-equiv="refresh" content="0; url=es/"></noscript>
<style>body{margin:0;min-height:100vh;display:grid;place-content:center;gap:1rem;background:#0e0d0c;color:#f2ede4;font:16px/1.5 ui-monospace,Consolas,monospace;text-align:center}a{color:#ffb020}</style>
<script>
(function () {
  try {
    var langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'es'];
    var first = String(langs[0] || 'es').toLowerCase();
    location.replace((first.indexOf('en') === 0 ? 'en/' : 'es/') + location.search + location.hash);
  } catch (e) {
    location.replace('es/');
  }
})();
</script>
</head>
<body>
<p><a href="es/">Español</a> · <a href="en/">English</a></p>
</body>
</html>
`;
writeFileSync(join(OUT, 'index.html'), rootHtml);

console.log('[build-pages] listo en %s (basePath: %s)', OUT, basePath || '(raíz)');
