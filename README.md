# Chromatic Atlas

A JavaScript-powered image gallery built for the muLearn Image Gallery task (`#cl-web-imagegallery`).

This is intentionally not a generic card grid. The visual direction is an editorial gallery/archive: dark ink surfaces, serif display typography, coral and cyan controls, asymmetric photo frames, and a focused lightbox experience.

## Features

- Category filters: `All`, `Neon`, `Still`, `Wild`, `Urban`
- Live search across title, category, mood, and description
- Featured image panel that updates when a gallery item is selected
- Lightbox modal with next/previous keyboard and button navigation
- Favorite state saved in `localStorage`
- Shuffle action to reorder the gallery
- Responsive layout for desktop, tablet, and mobile screens
- Accessible labels, semantic sections, and keyboard escape handling

## JavaScript Concepts Used

- Arrays of image data
- Loops with `forEach`
- Functions for rendering, filtering, selection, favorites, and modal behavior
- Conditionals for category/search matching and favorite state
- DOM creation and updates
- Event listeners for clicks, typing, and keyboard navigation
- `localStorage` for persistent favorites

## Run Locally

Open `index.html` directly in a browser, or run a small static server:

```bash
python -m http.server 5173
```

Then visit:

```text
http://localhost:5173
```

## Project Structure

```text
.
├── index.html
├── styles.css
├── script.js
└── README.md
```

## Image Credits

Gallery images are loaded from Unsplash image URLs for this educational assignment.
