# Portfolio

A WebGL liquid-glass carousel portfolio, built on the MIT-licensed
[liquid-glass-carousel](https://github.com/Yousuf-developer/liquid-glass-carousel)
by Yousuf-developer (three.js + GSAP + Next.js). See LICENSE.

## Make it yours
1. `lib/site.js` — your name, role, about text, email and social links.
2. `lib/carousel/config.js` — the `PROJECTS` list (`src`, `brand`, `desc`).
3. `public/` — drop in your own project images (any aspect ratio; replace the placeholders).

## Run
    npm install
    npm run dev      # http://localhost:3000
    npm run build

Deploy to Vercel by importing the folder/repo. Press `g` on desktop for the live tuning panel.
Phones and tablets (<1025px wide) get a simple scrolling list instead of the WebGL carousel.

The original demo images and font are not included (not covered by the license).
