# Zeitgeist’26 — promotional frontend demo
https://zeitgeist2k26.netlify.app/

A lightweight, five-screen experience designed for a promotional screen recording. This is a dummy frontend, not a live festival registration site. No backend, API, analytics, payment, account, database, or deployment. Form values exist only in memory and clear on reload/reset.

## Run

Requires Node.js 22+ and npm.

```sh
npm ci
npm run build
npm run preview
```

Open http://127.0.0.1:4173/. Keep that terminal open while recording. To edit with hot reload on a normal local environment, use `npm run dev`.

The production preview is preferred for recording. This workspace's Windows sandbox prevents esbuild's development dependency scan; the production build and preview work. `--configLoader runner` is included to avoid the sandbox's config-bundling restriction.

## Record

1. Use a portrait viewport around **390 × 844**, or your mobile browser. Desktop also works.
2. Click **Play demo** at the bottom. It supplies Alex / ZEIT26-DEMO, then loops through all five scenes every 5.5 seconds (27.5 seconds per cycle).
3. Use the full-screen icon at the top right for a clean browser presentation. Start your screen recorder separately.
4. Alternatively, click through manually, enter any dummy name and ID, and choose a vibe. The final pass reflects the name and selection.
5. **Pause demo**, the progress markers, and **Experience it again** let you repeat individual takes. No video is uploaded or automatically recorded.

The demo label and pass label intentionally distinguish this from official registration. Reduced-motion preferences disable decorative transitions. Very short screens can scroll rather than crop controls.

## Screens

- Invitation with floating original Zeitgeist shield
- Save the date: 22 & 23 December 2026, UCEK / JNTUK Kakinada
- Dummy name and college-ID form
- Thinker / Builder / Spotlight selection
- Personalised celebratory demo pass

## Stack and editing

React + Vite, plain CSS, Lucide icons, local Space Grotesk variable font. No Three.js runtime: the supplied shield artwork uses a lightweight perspective animation. The star canvas draws only on load/resize; the energy ribbon is a compressed WebP.

- `src/App.jsx`: all five scenes, text, vibe options and autoplay timer
- `src/styles.css`: responsive layout, colors, transitions
- `src/components/common/Logo/`: supplied Zeitgeist brand component
- `src/assets/`: supplied festival artwork
- `public/fonts/`: self-hosted font and SIL Open Font License
- `dist/`: compiled frontend, ready for local serving
- `screenshots/`: mobile and desktop captures of all five scenes

All visual assets and festival facts were taken from the user-supplied `Tarun841/fest_website` repository, branch `zeitgeist-3d`, commit `0b0039023c8570d567827ac5ccbe54eb797aea15`, and the linked Zeitgeist site. Screenshot references supplied in chat guided the purple/cyan palette, bold headings, and step-by-step invitation flow. The other college's names, dates, food choices and registration claims were not copied.

## Verification

With the preview running and Chrome installed:

```sh
npm test
```

Tests cover the full dummy form flow, required fields, selection, personalisation, restart, autoplay/pause, no local-storage writes, and 40 screen/viewport combinations from 320 to 1440 pixels. Results are in `test-results.json`; screenshots are refreshed by the test script. See `design-qa.md` for visual checks.

Production build: approximately **84.3 kB gzipped JavaScript** and **4.2 kB gzipped CSS**, with about **299 kB** of WebP artwork and a **22 kB** font. These are build measurements, not Lighthouse scores. No Lighthouse score or physical-device frame rate is claimed.

No paid services or new account integrations were installed. The existing Sites local workflow and browser tooling were used; dependencies are local npm packages. Deployment was deliberately excluded.
