# Rook Garden

Personal digital garden, works, essays (PDF), and study notes.

- **Visual Theme**: Everforest light/dark palette and serif/monospace typography, blended with misty coastal teal accents.
- **Bilingual**: Instant EN / 中文 switching persisted locally in `localStorage['rook-garden-view']`.
- **Deployment**: Static Astro build deployed automatically to GitHub Pages (`/rook-garden/`) via `.github/workflows/deploy.yml`.

## Local Development

```bash
npm install
npm run dev
npm run build
```

## Adding Content

- **PDF Papers & Essays**: Put the `.pdf` file in `public/pdfs/` named with the article title, then add a metadata `.md` file in `src/content/writing/` pointing `pdfUrl` to `/pdfs/<title>.pdf`.
- **Works**: Add a `.md` file in `src/content/works/`.
- **Study Notes**: Add a `.md` file in `src/content/notes/` (supports KaTeX math and Everforest dual-theme code highlighting).
