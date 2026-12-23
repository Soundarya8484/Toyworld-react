# ToyWorld React (JSX)

This project converts the 26 original ToyWorld HTML pages into individual React JSX page components, with shared Header/Footer components and React Router routes. Original CSS, images and JavaScript assets are retained. Legacy page scripts are loaded on their matching page to preserve the existing cart/product/form/search behavior.

## Run locally
1. Open this folder in VS Code.
2. Run `npm install`.
3. Run `npm run dev`.

## Production build
Run `npm run build`; Vite writes the deployable site to `dist/`.

## Vercel
Import this folder/repository. Framework: Vite; Build Command: `npm run build`; Output Directory: `dist`; Root Directory: the folder containing this package.json. `vercel.json` includes SPA routing fallback.

## Notes
- Each page body is rendered from its own JSX component under `src/Pages/`.
- Shared navigation and footer are in `src/Components/`.
- Original static HTML files are retained in `public/source-pages/` only as source data for the existing search/product scripts; they are not used as the rendered page templates.
- Forms that originally submit to external/server endpoints remain subject to those endpoints being available.
