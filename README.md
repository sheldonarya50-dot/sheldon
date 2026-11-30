# Atelier Portfolio — Creative Technologist

Editorial / architectural personal portfolio built with React, Vite, TypeScript, Tailwind CSS, Framer Motion, Lenis, and React Three Fiber.

## Requirements
- Node.js 20+
- npm 10+

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

## Project structure

```text
atelier-portfolio/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── data.ts
    ├── styles.css
    └── components/
        └── Scene.tsx
```

## Personalize before publishing

Edit `src/data.ts` to replace the fictional projects, experience, impact metrics, and skills. In `src/App.tsx`, update:
- `EMAIL`
- Name / initials and page copy
- Social profile URLs
- Local timezone in `useClock()` if needed

The case-study demo and source URLs intentionally point to generic example destinations. Replace them with verified project URLs before launch.

## Implementation notes

- The hero and mini sandbox use React Three Fiber with a physically based metal material and studio environment.
- The main scene responds to pointer movement. The sandbox exposes wireframe, roughness, and rotation controls.
- Lenis is initialized and cleaned up inside a React effect.
- The project drawer closes on Escape and backdrop click.
- Clipboard copy falls back to a `mailto:` link when browser clipboard permissions are unavailable.
- The profile content and all performance figures are fictional sample data. Replace them with verified facts.
- Remote images are served from Unsplash and Google Fonts are loaded remotely. For production, consider downloading and self-hosting licensed assets and fonts.
- The 3D canvas uses capped device pixel ratio to limit GPU load; test on target mobile devices and adjust scene quality as needed.
