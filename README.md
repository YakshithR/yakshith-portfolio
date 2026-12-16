# Yakshith — Terminal / 3D Data Centre Portfolio

A Next.js portfolio with a minimal terminal-inspired hero and a scroll-controlled Three.js data-centre fly-through.

## Requirements
- Node.js 20.9+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## Personalize before publishing

1. Replace `your-email@example.com` in `app/page.tsx`.
2. Replace the GitHub and LinkedIn placeholder URLs.
3. Replace the sample project repository URLs in `projects`.
4. Add your resume as `public/resume.pdf`.
5. Verify project descriptions accurately reflect what you have completed.
6. Update your name, role and skills if needed.

## Animation notes

The data-centre section is a sticky 3D scene. Its camera position is driven by the section's scroll progress. It uses procedural server racks, animated LEDs, moving data packets, network lines, lighting and fog.

The scene is real-time 3D geometry rather than a pre-rendered video. Performance depends on the visitor's device and browser.
