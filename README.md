# Portfolio

Carol Sánchez Agenjo's portfolio, built with the
[CS Design System](https://github.com/csagenjo/cs-design-system).

```
npm install
npm run dev      # http://localhost:5173/portfolio/
npm run build
```

- The design system is installed from GitHub (`cs-design-system` in `package.json`).
  Its components come with their own styles; the page imports `tokens.css` and
  `foundations.css` once, in `src/main.jsx`.
- Every push to `main` builds. Publishing to GitHub Pages turns on when the repo
  variable `PAGES_ENABLED` is `true`.
