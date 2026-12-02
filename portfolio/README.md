# Portafolio · Nelson Erices Briones

Portafolio personal construido con **Next.js App Router**, **React**, **TypeScript** y **Tailwind CSS 4**.

## Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- next-themes (tema café/beige y espresso)
- GSAP + `@gsap/react` para animaciones con `prefers-reduced-motion`

## Scripts

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm run build
npm run start
```

## Contenido

- `lib/data.ts`: perfil, proyectos, experiencia, educación y habilidades.
- `lib/site.ts`: datos de contacto, navegación y URL del sitio.
- `app/`: páginas, layout, SEO, sitemap, robots, manifest, 404 y legales.
- `components/`: header, footer, tarjetas de proyecto, tema y animaciones.
- `public/CV_Nelson_Erices_TI_General.pdf`: CV publicado.

## Variables de entorno

Copia `.env.example` a `.env.local` y define el dominio público:

```bash
NEXT_PUBLIC_SITE_URL=https://tu-dominio.cl
```

Se usa para canonical, Open Graph, sitemap y robots. Si no se define, se usa un fallback del repositorio.

## Despliegue

Compatible con Vercel. La aplicación vive en `portfolio/`, así que configura el **Root Directory** del proyecto en Vercel como `portfolio`, define `NEXT_PUBLIC_SITE_URL` con el dominio final y ejecuta `npm run build`.

El workflow de CI está en `.github/workflows/ci.yml`, en la raíz del repositorio, y ejecuta lint, typecheck y build sobre `portfolio/`.

## Criterios de contenido

- Solo se publican proyectos relevantes para full-stack, software y Excel/automatización.
- No se incluyen carpetas vacías, documentos internos, guías personales ni proyectos descartados.
- No se publican variables de entorno, tokens ni rutas privadas.
- Los enlaces y métricas se muestran solo cuando hay evidencia verificable.
