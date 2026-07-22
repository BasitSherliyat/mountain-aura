# Mountain Aura Organic — React Website

A single-page React site for Mountain Aura Organic, built with Vite. Sections for
Red Chilli Powder, Premium Shilajit, Pure Zafran (Saffron) and Dry Fruits, each
tied to its harvest elevation in Gilgit-Baltistan, plus an origin/trust section
and a WhatsApp ordering section.

## Run it locally

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

This outputs a static site to `dist/` that you can upload to any static host
(Netlify, Vercel, GitHub Pages, cPanel, etc.). Preview the production build with:

```bash
npm run preview
```

## Project structure

```
├── index.html               # Vite entry HTML (loads fonts + mounts React)
├── public/images/            # Product photography used across the site
├── src/
│   ├── main.jsx               # React root
│   ├── App.jsx                 # Assembles all sections + product content
│   ├── index.css               # All styling (design tokens at the top)
│   ├── hooks/useReveal.js      # Scroll-reveal animation hook
│   └── components/
│       ├── Nav.jsx             # Sticky header + mobile menu
│       ├── Hero.jsx            # Full-bleed banner hero
│       ├── RidgeNav.jsx        # Mountain-ridge divider / section nav
│       ├── Intro.jsx           # Brand promise strip
│       ├── ProductSection.jsx  # Reusable product layout (data-driven)
│       ├── Origin.jsx          # Origin story + trust badges
│       ├── Contact.jsx         # WhatsApp ordering cards
│       └── Footer.jsx
```

## Editing content

All product copy (titles, descriptions, chips, specs, pack sizes) lives in
`src/App.jsx` as props passed to `<ProductSection />` — edit the text there,
no need to touch the component logic. Colors, fonts and spacing are defined
as CSS custom properties at the top of `src/index.css`.

## Swapping images

Replace files in `public/images/` (keep the same filenames) or update the
`src` paths inside `App.jsx`, `Hero.jsx` and `Origin.jsx`.
