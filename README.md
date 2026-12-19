# Birthday surprise website

A static React + Vite site. It needs no server or backend once built.

## Run locally

1. Install Node.js (18+).
2. In this folder run `npm install`.
3. Run `npm run dev` and open the local URL Vite prints.

To create and preview the production build, run `npm run build` then `npm run preview`.

## Publish to Cloudflare Pages

### Direct upload

Run `npm install` and `npm run build`. Upload the contents of the generated `dist/` folder to Cloudflare Pages (or upload `birthday-website-cloudflare.zip`, which contains those files).

### Connect a Git repository

- Framework preset: **Vite**
- Build command: `npm run build`
- Build output directory: `dist`

This is a static site and needs no environment variables or backend. The YouTube birthday-song player and Instagram link require an internet connection; the rest of the site is local/static.
