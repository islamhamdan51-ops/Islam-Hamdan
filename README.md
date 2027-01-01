# Islam Hamdan, portfolio

Five pages in English, Spanish and French, built as a static Next.js site.

| What | Where |
| --- | --- |
| All text, in three languages | `src/data/site.ts` |
| Pages and components | `src/components/site/` |
| Styles | `src/app/globals.css` |
| Adding photos (any format) | `photos/README.md` |
| CV source (export to `public/cv/`) | `cv/Islam_Hamdan_CV.docx` |
| Redirects | `vercel.json`, and matching pages in `public/` for GitHub Pages |

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in out/
npm run lint && npm run typecheck
```

Pushing to `main` deploys to GitHub Pages through `.github/workflows/deploy.yml`. On Vercel no settings are needed.
