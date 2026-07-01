# Evermore — Funeral & Memorial Services

A premium, single-page funeral-home website built with **React + Vite** and **Framer Motion**. Dark, dignified memorial aesthetic with parallax, scroll-reveal animations, and an editorial layout.

## Features

- Sticky, shrinking header with smooth-scroll navigation
- Parallax hero with word-by-word reveal
- Sections: About, Services, Pricing packages, Gallery, Tributes, Journal, Contact
- Scroll-triggered reveal animations and hover effects throughout
- Fully responsive (mobile slide-in menu)

## Tech stack

- [React 18](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Framer Motion](https://www.framer.com/motion/) — animations
- [lucide-react](https://lucide.dev/) — icons
- Pure CSS with design tokens

## Getting started

```bash
npm install     # install dependencies
npm run dev     # start dev server
npm run build   # production build → dist/
npm run preview # preview the production build
```

## Notes

Imagery uses Unsplash placeholders themed for memorial services — swap the photo IDs in
`src/components/*` for your own client photos. The contact form is front-end only; wire it
to your backend/email service before going live.
