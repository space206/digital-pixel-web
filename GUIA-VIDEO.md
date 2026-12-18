# Guía para grabar el vídeo

Orden sugerido (unos 5 a 7 minutos). Sustituye `TU-URL` por la dirección de Vercel.

## 0. Presentación
"Es la web de servicios y precios de Digital Píxel, Tarragona. Proyecto propio con Next.js y TypeScript,
sin base de datos." Recorre inicio, un servicio, precios y contacto. Reduce la ventana para enseñar el diseño
responsive.

Cuenta también tus decisiones: un único archivo de datos (`src/data/sitio.ts`) del que salen páginas,
`llms.txt`, Markdown y JSON-LD; no se guardan datos personales; los precios son orientativos.

## 1. Isomorfismo: el mismo código en servidor y navegador
Enseña:
- `src/components/SelectorPlanes.tsx`: empieza con `"use client"`, pero **también** se ejecuta en el servidor
  para generar el HTML.
- `src/lib/precios.ts`: `textoPrecio` y `leerFiltro` se usan en el servidor (HTML, `para-agentes.md`) y en el
  navegador (selector).

Demuestra:
1. Abre `TU-URL/precios` y pulsa `Ctrl+U` (código fuente). Busca `67,80`: el precio ya viene en el HTML.
2. Explica: `○` / `●` en la salida de `npm run build` son páginas generadas en el servidor **al compilar**;
   `ƒ /precios` se genera en el servidor **en cada petición** (`export const dynamic = "force-dynamic"` en
   `src/app/precios/page.tsx`). Recarga y enseña que cambia la hora "Servidor: ...".

## 2. Hidratación
La hidratación es cuando React, en el navegador, toma el HTML ya pintado y le conecta los eventos.

Demuestra:
1. DevTools (`F12`) > `Ctrl+Shift+P` > *Disable JavaScript* y recarga `/precios`. Se ven todos los planes y el
   aviso "HTML generado por el servidor (todavía sin JavaScript)". El botón **Filtrar** funciona: recarga la
   página y filtra el servidor.
2. Vuelve a activar JavaScript y recarga. El aviso cambia a "Página interactiva: hidratada en tu navegador",
   desaparece el botón y al elegir un servicio filtra al instante. En la pestaña *Network* no se pide la página
   de nuevo.
3. Enseña en el código `useSyncExternalStore` (distingue servidor de navegador sin errores de hidratación) y
   `useSearchParams` (el filtro vive en la URL, así se puede compartir).

## 3. CI (integración continua)
Enseña `.github/workflows/ci.yml`: en cada push o pull request a `main` hace `npm ci`, lint, typecheck y build.

Demuestra que de verdad frena errores:
```bash
git switch -c demo-ci
# en src/data/sitio.ts cambia copPorEur: 3687.14 por copPorEur: "x"
git commit -am "demo: error de tipos"
git push -u origin demo-ci
```
Abre el pull request: la pestaña *Actions* sale en rojo en `typecheck`. Corrige, haz push y sale en verde.

## 4. CD (despliegue continuo) en Vercel
- El pull request genera una **previsualización** con su propia URL (su `robots.txt` bloquea la indexación).
- Al hacer *merge* en `main`, Vercel despliega a **producción** sin pasos manuales.
- Demuestra: cambia un texto, merge, enseña *Deployments* en Vercel y la web actualizada.

Importante: Vercel despliega por su cuenta, sin esperar a GitHub Actions. Para que un fallo de CI impida llegar
a producción, activa en GitHub la protección de `main` (*Settings > Rules*): exigir pull request y el check
"Instalar, lint, typecheck y build". Hazlo antes de grabar y enséñalo. No digas que está protegido si no lo
has activado.

## 5. SEO, IA y accesibilidad (breve)
- `TU-URL/para-agentes`, `/llms.txt`, `/para-agentes.md`, `/sitemap.xml`, `/robots.txt`.
- Misma información para todos: no hay detección de bots.
- Accesibilidad: recorre con `Tab` (enlace "Saltar al contenido", foco visible) y enseña la web en móvil.
  Puedes pasar Lighthouse en directo. No afirmes cumplimiento completo de WCAG: falta probar con lector de
  pantalla.
