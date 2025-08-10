# Design Playground

A minimal, visually striking React app to explore modern UI concepts — built with Vite, Tailwind CSS, and Framer Motion. No paid services or APIs.

## Features
- Animated Gradient Header with smooth transitions and a large title.
- Interactive Card Grid: 6 cards with hover scale & shadow, using free placeholder images.
- Theme Toggle: Light / Dark / Aurora (animated gradient background) modes.
- Fully responsive for mobile and desktop.
- Explanatory comments in the source code.

## Tech
- Vite + React
- Tailwind CSS
- Framer Motion

## Get started

Prereqs: Node.js 18+ and npm.

Install dependencies:

```bash
npm install
```

Run the dev server:

```bash
npm run dev
```

Then open the URL that appears in the terminal (usually http://localhost:5173).

## Project Structure

```
design-playground/
├─ index.html
├─ package.json
├─ postcss.config.js
├─ tailwind.config.js
├─ vite.config.js
├─ src/
│  ├─ index.css
│  ├─ main.jsx
│  ├─ App.jsx
│  └─ components/
│     ├─ AnimatedHeader.jsx
│     ├─ Card.jsx
│     └─ ThemeToggle.jsx
└─ README.md
```

## Notes
- Tailwind is configured with `darkMode: 'class'`, so dark mode is toggled via the `dark` class on `<html>`.
- Aurora mode adds `.theme-aurora` and `animate-aurora` to `<body>` for a soft animated gradient background.
- Images come from https://picsum.photos and are free to use as placeholders.
