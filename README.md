# Birthday surprise website

A static React + Vite site with GSAP animations and a locally bundled, original Web Audio birthday chime. The site does not need an external music file or backend.

## Run locally

1. Install Node.js (18+).
2. In this folder run `npm install`.
3. Run `npm run dev` and open the local URL Vite prints.

To create and preview the production build, run `npm run build` then `npm run preview`.

## Publish to Cloudflare Pages

### Direct upload

Run `npm install` and `npm run build`. Upload the contents of the generated `dist/` folder to Cloudflare Pages, or upload `birthday-website-cloudflare.zip`.

### Connect a Git repository

- Framework preset: **Vite**
- Build command: `npm run build`
- Build output directory: `dist`

The generated site is static and works offline after its files are available locally. The Instagram link requires an internet connection.
