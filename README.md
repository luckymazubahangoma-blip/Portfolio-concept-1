# Studio Form — Creative Agency Website Concept

A responsive, multi-page creative-agency website concept built around an expressive editorial identity, colourful art direction, polished surfaces and restrained scroll interactions.

> **Concept project only:** Studio Form is a fictional studio created for this independent portfolio concept. It does not represent an operating business.

## Pages

- `index.html` — Home
- `about.html` — About the studio
- `work.html` — Selected work
- `contact.html` — Project enquiry

## Project structure

- `sections/` — Shared navigation and footer markup
- `assets/` — Images and other project assets
- `styles/` — Global styles, shared visual system and page styling
- `interactivity/` — Shared navigation/footer loading, scroll reveals, FAQ sequence, project filters and contact interactions

The navigation and footer are injected from `sections/navbar.html` and `sections/footer.html` by `interactivity/main.js`. Keep the shared components and their styles in sync when making site-wide changes.

## Local preview

Serve the repository through a local web server so the shared HTML fragments can be fetched. Opening the pages directly with a `file://` URL will prevent the fragment loader from working in most browsers.

## GitHub Pages

The root-level `index.html` is the homepage entry point.
