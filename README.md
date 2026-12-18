# Digital Píxel: web isomórfica

Web de servicios y precios de Digital Píxel (Tarragona), hecha con Next.js (App Router), React y TypeScript.
Sin base de datos, sin claves y sin backend propio.

## Puesta en marcha

Requiere Node.js 20.9 o superior (la CI usa Node 24).

```bash
npm ci
npm run dev        # desarrollo en http://localhost:3000
npm run lint
npm run typecheck
npm run build
npm start          # sirve la compilación
```

Si `eslint` o `tsc` no aparecen tras instalar, es que tienes `NODE_ENV=production`: quita la variable
o usa `npm ci --include=dev`.

## Estructura

| Ruta | Qué es |
|---|---|
| `src/data/sitio.ts` | **Único archivo de datos**: contacto, servicios, precios y tipo de cambio |
| `src/lib/precios.ts` | Conversión y formato, usado en servidor y navegador |
| `src/lib/jsonld.ts` | Datos estructurados (schema.org) |
| `src/lib/markdown.ts` | `llms.txt` y `para-agentes.md` |
| `src/components/SelectorPlanes.tsx` | Componente interactivo hidratado |
| `src/app/` | Páginas, `sitemap.ts` y `robots.ts` |
| `.github/workflows/ci.yml` | Integración continua |

## Despliegue

1. Sube esta carpeta (es la raíz del repositorio) a GitHub, rama `main`.
2. En Vercel: *Add New > Project*, importa el repositorio y despliega con la configuración detectada (Next.js).
3. Opcional: define `SITE_URL=https://tu-dominio` si usas dominio propio. Sin ella se usa el dominio
   de producción que expone Vercel. Se usa en canonical, sitemap, robots y JSON-LD.

## Pendiente antes de publicar

- Aprobar precios convertidos, las dos erratas interpretadas (web corporativa y SEO local 4 fichas) e indicar IVA.
- Completar el aviso legal (es un borrador) y revisar la privacidad.
