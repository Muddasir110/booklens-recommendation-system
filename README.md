# BookLens (split React project)

This project is a split version of the single-file BookLens demo. It uses Vite + React and organizes the app into components and utility modules.

Quick start:

1. Install dependencies:

```bash
npm install
```

2. Run dev server:

```bash
npm run dev
```

Notes:
- The UI uses Tailwind-like utility classes in the JSX; only a minimal `styles.css` is included. For full parity install and configure Tailwind separately.
- Data and recommendation logic live under `src/data` and `src/utils`.
