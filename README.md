# abdulmuzammil.pages.dev

Source for my personal site: services, project case studies and contact details.

Built with [Astro](https://astro.build) and Tailwind CSS. It's a static site with almost no
JavaScript, so it's fast and costs nothing to host on Cloudflare Pages.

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
| Name, email, booking link, social links | `src/data/site.ts` (empty links are hidden) |
| Services, process, experience, achievements, toolkit | `src/data/content.ts` |
| Projects | `src/content/projects/*.md` |
| Résumé PDF | `public/Abdul-Muzammil-Resume.pdf` |
| Project screenshots | `public/images/projects/` |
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
image: /images/projects/my-project.jpg     # optional
images:                                    # optional gallery
  - src: /images/projects/my-project.jpg
    alt: What the screenshot shows
repo: https://github.com/abdulmuzammil134/my-project   # optional
demo: https://...                                      # optional live demo
tests: 12                                              # optional
---
```

The build fails with a clear message if a required field is missing.

## Deploying (Cloudflare Pages)

1. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → pick this repo.
2. Framework preset **Astro**, build command `npm run build`, output directory `dist`.
3. Every push to `main` redeploys. Turn on Web Analytics in the Pages project for free,
   cookie-free visitor stats.

If the project name gives a different `*.pages.dev` address, or a custom domain is added later,
update `site` in `astro.config.mjs`, `url` in `src/data/site.ts` and the sitemap line in
`public/robots.txt`.

## Notes

- `public/demos/fieldwork-academy/` is a self-contained prototype served as-is.
- The "try it" widgets on the Clinic Assistant and Ticket Triage pages are browser-only ports of
  those projects' offline modes; they make no network calls.
- Fonts (Inter, Instrument Serif) are self-hosted via Fontsource under the SIL Open Font License.
