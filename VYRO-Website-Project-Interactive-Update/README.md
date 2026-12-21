# VYRO Controller Brand Website

A responsive React + Vite concept website for VYRO. It uses the supplied front-view controller photograph as the official design reference and clearly labels all additional rear and mechanism visuals as concepts.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Cloudflare Pages

- Framework preset: Vite (or None)
- Root directory: `VYRO-Website-Project` when this folder is uploaded inside the repository with that name; otherwise leave blank when the project files are at repository root.
- Build command: `npm run build`
- Build output directory: `dist`
- Node.js: 20 or newer

`package.json` is at the project root.

## Routes

- `#/` — Homepage
- `#/products` — Product lineup
- `#/products/x` — VYRO X concept
- `#/products/p5` — VYRO P5 concept
- `#/technology` — Technology and development goals
- `#/about` — About VYRO
- `#/support` — FAQ and support status

## Interactive product features

- Product pages include a drag-to-turn, two-angle viewer with front/rear controls.
- The front product images are crops from the official supplied image.
- Rear images are concept renders illustrating the intended four-paddle layout. They are not photos of a finished prototype and do not represent finalized dimensions, paddle geometry or materials.
- The joystick removal video is an illustrative engineering motion study, not footage of a working controller. It represents a proposed unlock, lift and replace sequence. The retention mechanism, electrical contacts, sensor and durability still require engineering validation.
- The viewer is a two-view 180-degree preview, not a true 360-degree model. A full 360-degree viewer requires a complete 3D model or a consistent set of real multi-angle captures.

## Product accuracy notes

Features such as Hall-effect/TMR sensing, adjustable triggers, rapid-response modes and P5 audio improvements are presented as development possibilities or goals, not proven specifications. Platform compatibility and authentication are unconfirmed. There is no checkout, fake inventory or fabricated customer review.

## Public contact information

The site does not publish personal phone numbers, email addresses or personal social accounts. Add a dedicated VYRO business inbox and brand-owned support profiles when they are ready.
