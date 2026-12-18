# Mohamed Massous — Infrastructure Portfolio

A responsive, multilingual personal portfolio for Linux administration, cloud infrastructure and DevOps opportunities.

## Preview locally

No build system or backend is required.

```bash
git clone https://github.com/MedMassous/MedMassous.github.io.git
cd MedMassous.github.io
python3 -m http.server 8000
```

Open http://localhost:8000.

## Stack

- Semantic HTML, CSS and vanilla JavaScript
- Responsive light/dark themes
- English, French and Arabic (RTL) language support
- GitHub Pages deployment through GitHub Actions
- No database, server or third-party form service

## Interactive details

- Lightweight boot sequence (respects reduced-motion preferences)
- Interactive infrastructure-inspired hero graphic
- Simulated Linux terminal (not a real shell)
- Command palette: `Ctrl+K` / `⌘K`
- Optional sound effects, disabled by default
- Theme toggle, language toggle and Easter egg

## Before publishing

A few personal details are intentionally left unconfigured rather than fabricated:

1. Add the preferred public email address and connect the contact form or email link.
2. Add the final CV PDF (for example, `public/cv-mohamed-massous.pdf`) and link it from the contact section.
3. Add the public Red Hat and AWS credential verification URLs.
4. Confirm the project descriptions and any additional work you want to showcase.

The CloudOps Manager project is presented as a learning/personal project, and its monitoring graphic is explicitly marked as simulated. No live infrastructure or uptime claims are made.

## Deploy

1. Merge the feature branch into `main`.
2. In the repository, open **Settings → Pages**.
3. Set the build/deployment source to **GitHub Actions**.
4. The included workflow deploys the repository root to GitHub Pages on each push to `main`.

The public site will be available at:

`https://medmassous.github.io`

