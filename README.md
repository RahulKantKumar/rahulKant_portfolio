# Rahul Kant — React + Vite Portfolio

This project packages the final portfolio revision as a React application powered by Vite.

## Included

- Original desktop portfolio scene and scroll-to-portfolio transition
- Mobile-responsive hero with separate swipeable illustrations
- Original profile image and portfolio visuals embedded in the source
- Work accordion and project preview interactions
- Personal retail application screenshot carousel
- Responsive project layouts and shared skill badges
- Scroll reveal and reduced-motion handling
- Resume download asset

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this project folder to a GitHub repository.
2. Import the repository into Vercel.
3. Vercel should detect Vite automatically. The included `vercel.json` sets:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Deploy.

## Project structure

```text
.
├── public/
│   └── Rahul Kant_React Native.pdf
├── src/
│   ├── legacy/
│   │   ├── portfolio.js
│   │   └── retail-carousel.js
│   ├── App.jsx
│   ├── main.jsx
│   ├── portfolio-content.html
│   └── styles.css
├── index.html
├── package.json
├── vite.config.js
└── vercel.json
```

## Implementation note

React owns the application mount and Vite handles development/build/deployment. The existing portfolio has a tightly coupled scroll-driven scene, responsive DOM-generated illustration cards, and project interactions. Those behaviors are initialized after React mounts the original content, preserving the tested interaction behavior while moving the site into a standard React/Vite project structure.
