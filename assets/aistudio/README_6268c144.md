<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/236dae5e-c534-4d4f-ab95-0934c9669070

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## 3D homepage hero

The homepage now uses the standalone Rishit glass-sculpture hero integrated as a React component at `src/components/hero3d/RishitHero.jsx`.

Dependencies added:
- `@react-three/fiber` (React 19-compatible v9)
- `@react-three/drei` (v10)
- `gsap`

The existing site-wide `Navbar` remains active; the hero's internal navigation is disabled to avoid duplication. The hero poster fallback is served from `public/hero/r-poster.webp`.

Install dependencies and verify with:

```bash
npm install
npm run build
```

