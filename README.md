# Asset Core

Marketing website for **Asset Core Property Management**, which provides integrated facility management for housing societies, developers and commercial properties in Pune, Maharashtra.

## Tech stack

- [Next.js](https://nextjs.org) 16 (App Router) with React 19 and TypeScript
- Tailwind CSS 4
- [`motion`](https://motion.dev) for animations
- [Phosphor Icons](https://phosphoricons.com)

## Getting started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3005](http://localhost:3005) in your browser.

| Script          | What it does                    |
| --------------- | ------------------------------- |
| `pnpm dev`      | Start the development server    |
| `pnpm build`    | Create a production build       |
| `pnpm start`    | Serve the production build      |
| `pnpm lint`     | Run ESLint                      |

## Pages

| Route                  | Purpose                              |
| ---------------------- | ------------------------------------ |
| `/`                    | Home                                 |
| `/about`               | About the company                    |
| `/services`            | Services overview                    |
| `/services/societies`  | Services for housing societies       |
| `/services/developers` | Services for developers              |
| `/contact`             | Contact page with enquiry form       |

## Project structure

```
public/
  brand/            Logo and icon
  images/           Photography used across pages
src/
  app/              Routes, layout and global styles
  components/
    forms/          ContactForm
    layout/         Navbar, Footer
    sections/       Reusable page sections (hero, grids, CTA banner, ...)
    ui/             Primitives (Button, Container, Section, Reveal, ...)
  data/             All site copy and content, one file per page or topic
  lib/              Small helpers (cn)
```

Page copy lives in `src/data/`, so most text changes do not require touching components. Company-wide facts (name, tagline, contact details, CTA label) are in [`src/data/site.ts`](src/data/site.ts).

## Open items

- **Contact details:** `site.contact` in `src/data/site.ts` is empty. Empty values are hidden in the UI until real phone, email and address are added.
- **Contact form backend:** the form in `src/components/forms/ContactForm.tsx` is frontend-only and does not submit anywhere yet.
- **Logo:** `public/brand/` holds the official logo as SVG (vector) and PNG: `logo-horizontal`, `logo-vertical`, `logo-mark`, `logo-name`, plus `logo-mark-dark` (on a dark tile, used for the app icon). Source PDFs came from the brand folder.
- **Brand colour:** the mid-green `#3F8F58` in `src/app/globals.css` is an estimate and should be confirmed against the brand palette.

## Notes for contributors

This project uses a Next.js version with breaking changes from older releases. See [AGENTS.md](AGENTS.md) and the docs in `node_modules/next/dist/docs/` before changing framework-level code.
