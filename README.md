# axyl-casc.github.io

A modern personal portfolio site for **Axyl Carefoot‑Schulz**, built with **React + TypeScript + Vite + Tailwind CSS + DaisyUI**.

This repository powers a multi-page portfolio experience (implemented as path-based rendering in a Vite SPA) with:

- A detailed home page (about, skills, projects, experience, education, hobbies)
- Dedicated pages for project and hobby details
- Tag-based browsing across portfolio content
- Light/dark theme support with persisted preference
- Accessibility-focused UX elements (skip link, semantic sections, scroll-to-top, hash navigation support)

---

## Tech Stack

- **Framework:** React 18
- **Language:** TypeScript
- **Build tool:** Vite 5
- **Styling:** Tailwind CSS + DaisyUI
- **Package manager:** npm

---

## Getting Started

### Prerequisites

- **Node.js** 18+ (recommended)
- **npm** 9+

### Install dependencies

```bash
npm install
```

### Start development server

```bash
npm run dev
```

Vite will print a local URL (typically `http://localhost:5173`).

### Create a production build

```bash
npm run build
```

### Preview the production build locally

```bash
npm run preview
```

---

## Available Scripts

- `npm run dev` — Start Vite dev server
- `npm run build` — Type-check, build, prerender every route, and generate `sitemap.xml`
- `npm run verify` — Validate the generated HTML, canonical URLs, metadata, heading structure, sitemap coverage, and JSON-LD
- `npm run preview` — Preview production build output

---

## SEO and Static Prerendering

The production build is a static, prerendered site. `npm run build` does three things:

1. Builds the client bundle with Vite.
2. Builds `src/entry-server.tsx` and renders every route with `react-dom/server`.
3. Writes route-specific HTML files, `sitemap.xml`, and `.nojekyll`.

Generated routes:

- `/` → `dist/index.html`
- `/apps` → `dist/apps.html`
- `/other_projects` → `dist/other_projects.html`
- `/other_hobbies` → `dist/other_hobbies.html`
- `/tech-stack` → `dist/tech-stack.html`
- `/projects/:slug` → `dist/projects/:slug.html`
- `/hobbies/:slug` → `dist/hobbies/:slug.html`
- `/tags/:slug` → `dist/tags/:slug.html`

GitHub Pages serves `/projects/goguesser` from `projects/goguesser.html`, so the current extensionless URLs stay unchanged and no trailing-slash redirects are introduced.

SEO metadata is centralized in `src/seo.ts`. Route resolution lives in `src/router.ts`, and tag labels/slugs are defined in `src/tagRegistry.ts` and `src/utils/tags.ts`. The source `index.html` keeps a homepage fallback for `npm run dev`; production builds replace the entire head with `src/seo.ts` output.

Tags with fewer than two items are generated with `noindex, follow` and omitted from the sitemap. Tags with two or more items are indexable.

`public/404.html` is a real static not-found page with `noindex, follow`; the old JavaScript redirect was removed.

### Deployment

After `npm run build`, publish the **entire contents** of `dist/` to the `axyl-casc.github.io` repository. This includes the nested `projects/`, `hobbies/`, and `tags/` route files plus `sitemap.xml`, `robots.txt`, `404.html`, `.nojekyll`, and `icon.ico`. Publishing only `dist/index.html` will leave the new routes unavailable.

---

## Application Routing

This project uses **path detection in `src/router.ts`** (instead of React Router) to render pages. The client reads `window.location.pathname`; the prerenderer passes the route path directly to `<App path="..." />`.

Supported paths include:

- `/` → Home page
- `/apps` → Mobile-friendly app links page for Compiled and Companion Baduk
- `/other_projects` → Extended projects listing
- `/other_hobbies` → Extended hobbies listing
- `/tech-stack` → Interactive technology stack
- `/projects/:slug` → Individual project details
- `/hobbies/:slug` → Individual hobby details
- `/tags/:slug` → Tag-focused content page (for example `/tags/react`)

Additionally, hash fragments (for example `/#projects`) are supported for in-page section navigation and smooth scrolling.

---

## Project Structure

```text
.
├─ src/
│  ├─ assets/                 # Static images/icons
│  ├─ components/             # Reusable UI components (header, footer, grids, etc.)
│  ├─ layouts/                # Page layout shell
│  ├─ pages/                  # Page-level view components
│  ├─ utils/                  # Shared utilities (e.g., tag color mapping)
│  ├─ App.tsx                 # Main app entry and path-based routing logic
│  ├─ main.tsx                # React mount point
│  ├─ projects.ts             # Project content/data
│  ├─ projectsCards.tsx       # Featured project selection/cards
│  ├─ hobbies.tsx             # Hobby content/data
│  ├─ hobbiesCards.tsx        # Featured hobby selection/cards
│  ├─ experience.tsx          # Experience timeline/content
│  └─ education.tsx           # Education timeline/content
├─ index.html
├─ tailwind.config.ts
├─ vite.config.ts
└─ package.json
```

---

## Theming

The app includes a light/dark theme toggle.

- Theme value is stored in `localStorage` under `theme`
- `data-theme` is applied to `document.documentElement`
- Social icons in the header adapt to theme for visual contrast

---

## Content Updates

To update portfolio content, edit data/content files in `src/`:

- `src/projects.ts` and `src/projectsCards.tsx`
- `src/hobbies.tsx` and `src/hobbiesCards.tsx`
- `src/experience.tsx`
- `src/education.tsx`

If you add new tags in project, hobby, experience, education, or tech-stack data, they are collected automatically by `src/tagRegistry.ts` and get a clean slug under `/tags/<slug>`. Tags with two or more related items are indexable; tags with one item are generated with `noindex, follow`. Avoid two different labels that normalize or slugify to the same value, because the build will fail with a collision error.

The custom PC builds, Raspberry Pi handheld, and Debian home lab are separate entries at the end of `src/projects.ts`, under the existing `other` section. Subject categories use the existing tags rather than a separate category system. The featured software ordering is preserved.

These entries currently use the existing text-only layout because no project photographs are available. To add photographs later, place them in a project-specific folder under `src/assets/images/projects/`, import them in `src/projectAssets.ts`, and set the entry's `thumbnail` and `gallery` fields. Use descriptive gallery captions, which also provide alt text on the detail page. No placeholder image URLs or external project links are needed.

---

## Accessibility Notes

The app includes several accessibility-focused patterns:

- Skip link to jump directly to main content
- Semantic sectioning and heading hierarchy
- Keyboard-reachable interactive elements
- Smooth hash navigation to section IDs

---

## Deployment

The live site is served from the separate `axyl-casc/axyl-casc.github.io` GitHub Pages repository.

Typical deployment flow:

1. Build and verify the site: `npm run build && npm run verify`
2. Copy the **entire contents** of `dist/` into the root of the `axyl-casc.github.io` repository
3. Commit and push the deploy repository

> Important: GitHub Pages must publish the compiled `dist/` output, not the raw source files. Do not publish only `index.html`; the prerendered `projects/`, `hobbies/`, and `tags/` HTML files, `sitemap.xml`, `robots.txt`, `404.html`, `.nojekyll`, and `icon.ico` must be deployed too. If Pages serves `src/main.tsx` directly, browsers will reject it with a strict MIME-type module error.
>
> If you deploy under a subpath instead of the root domain, ensure Vite `base` and link/path handling are configured appropriately.

---

## Troubleshooting

### Styles are missing or look incorrect

- Confirm dependencies were installed: `npm install`
- Confirm Tailwind/PostCSS config files are present
- Restart dev server after config changes

### A route shows the wrong page

- Check route matching in `src/router.ts`
- Verify slug values exist in the source data arrays for projects/hobbies
- Confirm the route was generated by `npm run build` (check `dist/` for the matching `.html` file)

### Theme does not persist

- Confirm browser storage is enabled
- Check for errors related to `localStorage` access

---

## License

No license file is currently included in this repository.
If you intend this project to be open source, add a license (for example, MIT) in a `LICENSE` file.
