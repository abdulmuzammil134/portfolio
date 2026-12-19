# portfolio.abdulmuzammil134.workers.dev

Source for my personal site: services, project case studies and contact details.

Built with [Astro](https://astro.build) and Tailwind CSS. It's a static site: no framework
runtime, a few small scripts for the animations and the contact brief, and nothing that needs a
server, so it costs nothing to host on Cloudflare Pages.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs to dist/
```

Node 22.23 or newer.

## Editing

| What | Where |
|---|---|
| Name, email, booking link, social links, analytics token | `src/data/site.ts` (empty values are hidden / switched off) |
| Services, process, experience, achievements, toolkit | `src/data/content.ts` |
| Projects | `src/content/projects/*.md` |
| Résumé PDF | `public/Abdul-Muzammil-Resume.pdf` |
| Screenshots in browser and phone frames | `public/images/shots/` (1200×700 desktop, 390×844 phone, WebP) |
| Social-share images | `public/images/projects/` (JPG or PNG) |
| Colours and fonts | `src/styles/global.css` (`@theme` and `.dark`) |

### Adding a project

Create `src/content/projects/my-project.md`. Everything is front matter; the page at
`/work/my-project/` and the card on the home page are generated from it.

```yaml
---
title: My Project
tagline: One sentence on what it does for the client.
status: Open source        # Open source | In daily use | Prototype | In progress
order: 6                   # position on the home page
size: small                # large (4×2) | wide (4×1) | small (2×1) in the grid
problem: What was slow, manual or risky before.
solution: What I built, in plain words.
features:
  - First capability
  - Second capability
stack: [Python, Flask]
value: What changes for the client. No invented numbers.
image: /images/projects/my-project.jpg     # optional, used when the page is shared
images:                                    # optional; first desktop one goes on the card
  - src: /images/shots/my-project.webp
    alt: What the screenshot shows
    url: localhost:5000                    # optional, shown in the browser frame
  - src: /images/shots/my-project-phone.webp
    alt: The same screen on a phone
    device: mobile
repo: https://github.com/abdulmuzammil134/my-project   # optional
demo: https://...                                      # optional live demo
tests: 12                                              # optional
---
```

The build fails with a clear message if a required field is missing.

## Deploying (Cloudflare Workers, static assets)

`wrangler.jsonc` tells Cloudflare to serve the built `dist/` folder as static files. There is no
Worker code, and static-asset requests are free.

1. Cloudflare dashboard → Workers & Pages → Create → Import a repository → pick this repo.
2. Project name `portfolio` (must match `name` in `wrangler.jsonc`), build command
   `npm run build`, deploy command `npx wrangler deploy` (the default).
3. Every push to `main` redeploys. The site lives at `portfolio.<your-subdomain>.workers.dev`.

When the final address is known (or a custom domain is added), update `site` in
`astro.config.mjs`, `url` in `src/data/site.ts` and the sitemap line in `public/robots.txt`.

## Notes

- Animations are CSS first and all of them switch off for visitors who ask for reduced motion.
  Without JavaScript the page still shows everything; only the effects are lost.
- The contact brief builds an email in the visitor's own mail app. Nothing is sent or stored by
  the site, so there's no form backend to pay for or secure.
- The browser and phone frames, the hero grid, the marquee and the border light are adapted
  from Magic UI (MIT). See `THIRD_PARTY_NOTICES.md`.

- `public/demos/fieldwork-academy/` is a self-contained prototype served as-is.
- The "try it" widgets on the Clinic Assistant and Ticket Triage pages are browser-only ports of
  those projects' offline modes; they make no network calls.
- Fonts (Inter, Instrument Serif) are self-hosted via Fontsource under the SIL Open Font License.
