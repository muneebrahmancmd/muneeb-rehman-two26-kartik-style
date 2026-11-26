# 🎨 Muneeb Rehman — Two26-style portfolio (React + Vite)

**Creative developer & designer portfolio — 18 live projects, GSAP scroll choreography and Lottie service icons.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-muneeb--rehman--two26--kartik--style.vercel.app-brightgreen)](https://muneeb-rehman-two26-kartik-style.vercel.app)

## About

Muneeb Rehman — creative developer, web and graphic designer from Pakistan. Live projects, 3D and AI visuals.

Layout, fonts and animations (GSAP scroll choreography, Lottie service icons) follow the source repo
`kartik7588/two26`. All text, links and branding are Muneeb Rehman's.

## Features

- Home grid and Work page with 18 project screenshots, each opening its live website in a new tab
- GSAP scroll choreography across the site
- Lottie-animated service icons (7 service animations)
- SPA routes `/work` and `/about` (Vercel rewrite serves `index.html`)

## Tech Stack

- React 19 + Vite 7
- GSAP 3 + lottie-web
- Plain CSS

## Projects

The Work page and the home grid use the 18 screenshots + links from `muneeb-projects-for-claude`
(`public/projects/`, list in `src/data/projects.json`). Clicking a project opens its live website in a new tab.
No live iframe previews are used.

To add a project: drop an image in `public/projects/`, add `{slug,title,category,image,url}` to `src/data/projects.json`.

## Run Locally

```bash
npm install
npm run dev
npm run build
```

`vercel.json` keeps the SPA rewrite for direct visits to `/work` and `/about`.

## Caveats

- The original design is someone else's work: get permission/licence before publishing publicly and credit the author.
- Kept from the original: MD Nichrome / Neue Montreal fonts, Two26 SVG illustrations (hands, chair, loop lines, contact art). Check their licences or swap them.
- Replaced: logo and footer wordmark (MUNEEB / MUNEEB REHMAN), hero video (now a slideshow of your screenshots), team photo, service animations, case-study pages (removed).
- Sebg Style uses the link from `link.txt` (`muneeb-rehman-sebg-style.vercel.app`).
- Two26 Style and Peach Style have no screenshot in the folder, so they are not listed.

## Author

**Muneeb Rehman** — [GitHub](https://github.com/muneebrahmancmd)

⭐ Star this repo if you like it!
