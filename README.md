# Dr. Abhigyan Barman — Personal profile

A responsive, editorial personal website built with semantic HTML, custom CSS, JavaScript, [GSAP](https://gsap.com/), [Lenis](https://lenis.darkroom.engineering/), [Lucide](https://lucide.dev/), and a PHP contact endpoint. Visual inspiration: [Awwwards](https://www.awwwards.com/) and [21st.dev](https://21st.dev/). The implementation is custom; it does not copy a component or claim an award.

## Run locally

```sh
npm install
npm run dev
```

Open `http://localhost:5173`. The Vite development and preview servers implement the same contact endpoint as PHP so the form works without a local PHP installation. `npm test` runs the contact validation tests. `npm run test:browser` runs the desktop/mobile interaction checks while the dev server is running. `npm run build` creates `dist/`; `npm run preview` previews that build.

## Deploy

Upload the contents of `dist/` to a PHP 8+ host. The contact handler is copied to `api/contact.php`. The PHP `filter` extension should be enabled; `mbstring` is optional. The handler stores submissions in `data/messages.jsonl` outside the document root by default; set `CONTACT_STORAGE_DIR` to a writable, private directory if your host does not permit writing to the parent directory. Keep that directory private and outside the public web root. The Node development endpoint writes to the ignored `data/` directory. No email delivery service is configured; connect one if email notifications are wanted.

## Personalization and content

- The name and title come from the request. No credentials, affiliations, dates, awards, testimonials, or contact details have been invented.
- The portrait in `public/images/portrait.jpg` is AI-generated and explicitly marked as illustrative. Replace it with an authorized portrait of Dr. Barman before public launch; update the visible caption and alt text in `index.html` when doing so.
- The journal image is illustrative; the other artwork is original inline SVG.
- Biography, values, and field notes are editable illustrative editorial copy, not verified quotations or biographical claims. Replace them with approved copy as available.
- Main content: `index.html`; design: `src/style.css`; interactions and field-note content: `src/main.js`.
- The form includes validation, a honeypot, accessible feedback, and a development rate limit. Configure production rate limiting at the host or reverse proxy for public deployment.
