# ari5t.github.io

Live: https://me.ari5t.com

Personal portfolio. Astro, TypeScript, Motion, web-vitals.

```bash
npm install
npm run dev      # local server
npm run check    # type check
npm run build    # output in dist/
```

- Texts: `src/i18n/en.ts`, `src/i18n/uk.ts`.
- Versions per CV: `/` full-stack, `/frontend/`, `/backend/` (and the same under `/uk/`). Their texts are in `src/i18n/roles.ts`, case order in `src/data.ts`. Old `?focus=frontend|backend` links redirect there.
- Put the CV (without phone number) at `public/cv.pdf`; the download buttons appear automatically.
- Push to `main` deploys to GitHub Pages (set Pages source to "GitHub Actions").
