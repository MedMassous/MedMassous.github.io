# Mohamed Massous — Cloud Infrastructure Portfolio

A static, responsive portfolio focused on Linux system administration, cloud infrastructure, automation and DevOps foundations.

## Run locally

No build system, database or backend is required.

```bash
git clone https://github.com/MedMassous/MedMassous.github.io.git
cd MedMassous.github.io
python3 -m http.server 8000
```

Open http://localhost:8000.

## Technology

- Semantic HTML, CSS and vanilla JavaScript
- Responsive light and dark themes
- English, French and Arabic language switching with RTL layout
- GitHub Pages deployment through GitHub Actions
- No runtime dependencies or third-party JavaScript libraries

## Features

- Short boot animation that respects reduced-motion preferences
- Interactive infrastructure-inspired hero artwork
- Simulated Linux terminal (not a real shell)
- Keyboard-accessible command palette: `Ctrl+K` / `⌘K`
- Optional sound effects, disabled by default
- Theme and language preferences
- Responsive navigation and scroll-aware section links
- Direct email, GitHub, LinkedIn and CV links

## Quality checks

Every deployment runs:

- `node --check script.js`
- `node scripts/validate-site.mjs` to check page landmarks, IDs, in-page links, local assets, metadata, accessibility hooks and CSS structure.

The project is intentionally static. The contact email link opens the visitor's email client; there is no server-side contact form.

## Deployment

Pushes to `main` run validation first. GitHub Pages deploys only if the checks pass.

Public site: https://medmassous.github.io/
