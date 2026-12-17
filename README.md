# Ellen Eaindray — Personal Portfolio

A single-page personal portfolio for **Htet Myat Lwin (Ellen) Eaindray** — International Business student, project & programme coordinator, and events, partnerships & business development enthusiast based in Pathum Thani, Thailand.

Built with Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS, Framer Motion, Lucide icons, next-themes and next/image.

## Getting started

Dependencies are already installed in `node_modules`. To run locally:

```bash
npm run dev        # start the dev server at http://localhost:3000
npm run typecheck  # TypeScript check (tsc --noEmit)
npm run build      # production build
npm run start      # serve the production build
```

Fonts (Cormorant Garamond & DM Sans) are **self-hosted** via `next/font/local` from `src/app/fonts/`, so the site makes no external font requests at runtime.

## Before publishing — placeholders to replace

A few details were not supplied and are intentionally marked as placeholders so nothing is invented:

| What | Where | Current value |
| --- | --- | --- |
| Email address | `src/data/profile.ts` → `PROFILE.email` | `hello@example.com` |
| LinkedIn URL | `src/data/profile.ts` → `PROFILE.linkedin` | `https://www.linkedin.com/` (generic home page) |
| Production domain | env var `NEXT_PUBLIC_SITE_URL` (fallback `https://ellen-eaindray.vercel.app`) | used for metadata, Open Graph, sitemap, robots and JSON-LD |
| Real profile photo / logos / certificates | `public/images/…` (see table below) | current files or labelled "preview coming soon" placeholders |

### Images

All image paths live in one place: **`src/data/images.ts`**. Replace a file in `public/images/…` with the real asset (keeping the same filename & aspect ratio) and the whole site picks it up automatically. `placeholder: true` marks artwork that is a stand-in.

| Section | Files | Status |
| --- | --- | --- |
| Hero & About portraits | `public/images/profile/profile.jpg`, `public/images/profile/about.jpg` | Real photos |
| University logo | `public/images/university/rangsit-university.png` | Real logo (white-on-transparent; inverted automatically in light mode) |
| Experience logos | `public/images/experience/*.svg` | Generated monogram placeholders |
| Volunteering logos | `public/images/volunteering/*.svg` | Generated monogram placeholders |
| Project covers | `public/images/projects/*.svg` | Generated typographic cover art |
| Certificates (real) | `certificates/foundation-course.jpg`, `english-level-4.jpg`, `siemens-simulation.png`, `ric-music-club-achievement.jpg`, `take-your-time-appreciation.jpg` | Real scans |
| Certificates (missing) | `certificates/ielts-placeholder.svg`, `certificates/japan-study-tour-placeholder.svg` | Labelled "preview coming soon" placeholders |
| Social share image | `public/og-image.png` | Generated 1200 × 630 |
| CV | `public/Htet_Myat_Lwin_Eaindray_CV.pdf` | PDF generated from the same content as the site — review/replace with the final CV |
| Favicon | `src/app/icon.svg` | Generated "E" monogram |

Images are rendered through `SmartImage` (`src/components/ui/SmartImage.tsx`), which skips optimisation for SVGs and falls back to `public/images/placeholder.svg` if a file is ever missing. Profile / project thumbnails use `object-cover`; certificates and logos use `object-contain`.

## Editing content

All copy lives in `src/data/`, fully separated from the UI:

- `profile.ts` — name, headline, hero description, About copy, interests, stats, nav items, section headings, contact details, CV path
- `experience.ts` — 6 organisations / 7 roles (Saya Foundation holds two positions)
- `education.ts` — Rangsit University, BBA International Business, CGPA 3.96 / 4.00
- `projects.ts` — 6 selected projects
- `volunteering.ts` — 5 volunteering & leadership entries
- `awards.ts` — Japan Study Tour honour
- `certifications.ts` — 4 certifications (plus optional `credentialUrl`; the "Show Credential" button only appears when a URL is set)
- `images.ts` — central image map

TypeScript interfaces for every content type are in `src/types/content.ts`.

## Contact form

The form validates on the client (name, email, subject, message) and then opens the visitor's email app with the message pre-filled via a `mailto:` link addressed to `PROFILE.email`. There is no backend, so nothing is sent silently and the inline status message says so honestly. To use a form service instead, replace `handleSubmit` in `src/components/sections/ContactForm.tsx`.

## Project structure

```
src/
  app/
    layout.tsx          # fonts, metadata / Open Graph, providers, navbar, footer
    page.tsx            # composes all nine sections (home, about, experience, education,
                        # projects, volunteering, awards, certifications, contact)
    globals.css         # theme tokens (light + dark), base styles, small utilities
    icon.svg            # favicon
    sitemap.ts          # /sitemap.xml
    robots.ts           # /robots.txt
    not-found.tsx       # 404 page
    fonts/              # self-hosted woff2 files
  components/
    layout/             # Navbar (+ mobile menu), ThemeToggle, Footer
    providers/          # Providers (next-themes, reduced-motion config), LightboxProvider
    sections/           # Hero, About, Experience, Education, Projects, Volunteering,
                        # Awards, Certifications, Contact, ContactForm
    ui/                 # Button, SectionHeading, Reveal/Stagger, SmartImage, ZoomableImage,
                        # ExperienceCard, ProjectCard, ProjectModal, CertificateCard,
                        # Modal, ImageLightbox
  data/                 # content & image map (see above)
  hooks/                # useActiveSection (scroll-spy for the navbar)
  lib/                  # cn helper, site constants
  types/                # content interfaces
public/
  images/               # portraits, logos, certificates, project covers, placeholders
  og-image.png
  Htet_Myat_Lwin_Eaindray_CV.pdf
```

## Design & accessibility notes

- **Themes**: warm cream/beige light palette (default) and charcoal dark palette. Toggle in the navbar; preference is stored in `localStorage` (`ellen-portfolio-theme`) via `next-themes` (`attribute="class"`). Colours are RGB-triplet CSS variables in `globals.css`, mapped to Tailwind tokens.
- **Navigation**: fixed navbar with scroll-state background, active-section indicator (scroll-spy), smooth anchor scrolling with header offset, and a full-screen mobile menu (Escape to close, scroll lock, closes on resize to desktop).
- **Motion**: subtle fade-and-rise reveals, staggered card grids, image zoom on hover, animated project modal & certificate lightbox, animated mobile menu. Everything respects `prefers-reduced-motion` (Framer Motion `MotionConfig reducedMotion="user"` plus CSS media query).
- **Lightbox** (`components/ui/ImageLightbox.tsx` + `LightboxProvider`): opens real certificates & credential scans, supports ← / → navigation, Escape / backdrop / close-button dismissal, focus trap and focus restore. Placeholder certificates are not zoomable.
- **Project modal**: opens project details on card / "Details" click using the same accessible `Modal` primitive.
- **SEO**: per-page metadata, canonical, Open Graph + Twitter cards, JSON-LD `Person` schema, `sitemap.xml`, `robots.txt`, semantic landmarks and descriptive alt text.

## Deploying to GitHub Pages

This repository is configured for a static export and includes a GitHub Actions workflow at `.github/workflows/deploy-pages.yml`. Pushes to `main` build and deploy the site automatically at:

`https://linthittun3.github.io/ellen-portfolio/`

In the repository settings, open **Pages** and set **Source** to **GitHub Actions**. The workflow supplies the project base path and production URL so assets, metadata and the downloadable CV resolve correctly.

## Deploying to Vercel

Import the repository into Vercel (framework preset: Next.js; build command `npm run build`). Set the optional environment variable `NEXT_PUBLIC_SITE_URL` to the final custom domain so canonical URLs, Open Graph, sitemap and JSON-LD point to it.
