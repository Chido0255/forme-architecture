# FORME — Architecture & Interior Design Studio

> **Spaces that speak.**
>
> A sophisticated digital presence for FORME, a fictional architecture and interior design studio — built as a premium service-based business website demonstrating editorial design and visual storytelling.
>
> **Digital concept by IAD Tech Limited.** The FORME identity is presented as visually independent; the IAD attribution appears only as a subtle footer line.

---

## 1. Design Rationale

### Brand positioning
FORME is positioned as a respected international practice: minimal, intelligent, architectural, refined, artistic and contemporary. Every design decision was made to make a potential client feel that the studio understands space, aesthetics and functionality — without shouting.

### Art direction
| Token | Value | Role |
|---|---|---|
| Warm ivory | `#F6F1E8` | Primary background — paper-like warmth |
| Ivory 2 | `#EFE8DA` | Section alternation, panels |
| Sand | `#E3D7C3` | Image placeholders, subtle fills |
| Stone | `#CFC6B4` | Borders, secondary surfaces |
| Muted taupe | `#8C7E6E` | Captions, labels, secondary text |
| Dark charcoal | `#1A1815` | Text, dark sections, footer |
| Natural wood | `#9A7B5A` | Accent (demonstration notice) |

No loud colours, no decorative gradients, no rounded-card clutter. Depth comes from photography, hairline rules, generous whitespace and typographic contrast.

### Typography
- **Headings:** *Fraunces* — an expressive editorial serif (light weights, italic accents) that gives the site its architectural-editorial voice.
- **Body / UI:** *Inter* — a minimal modern sans for legibility at small sizes.
- Labels use uppercase with wide tracking (`0.18–0.28em`) to create the quiet, gallery-like rhythm of architecture practice websites.

### Imagery
Architectural photography is the primary visual element. All imagery is sourced from Pexels (free to use, optimised via CDN parameters) and selected for material honesty — concrete, stone, timber, water and light. Images use `loading="lazy"` below the fold and descriptive `alt` text throughout.

### Editorial principles
- **Restraint:** one idea per section; hairlines instead of shadows; square corners instead of rounded cards.
- **Hierarchy through scale:** oversized serif headlines against small tracked labels.
- **Motion with purpose:** subtle scroll reveals (fade + 28px rise, 0.9s ease), slow image zooms on hover, parallax hero — never interfering with reading.

---

## 2. Site Structure

A single-page application with state-based routing (no server required, deployable as a static site):

| Page | Route state | Contents |
|---|---|---|
| **Home** | `home` | Full-screen hero with parallax + grain, marquee strip, studio introduction with stats, selected projects, philosophy trio, services index, featured case study (Solstice Residence), consultation CTA |
| **Projects** | `projects` | Portfolio grid with category filtering (All / Residential / Interior / Commercial / Retreat), live count, keyboard-accessible cards |
| **Project Detail** | `project` | Hero photography, overview, design objectives, materials & approach, image gallery with lightbox, project information panel, related projects |
| **Studio** | `studio` | Philosophy, five-stage design process, values, team presented by fictional role (no fabricated identities) |
| **Services** | `services` | Five expandable services (Residential Architecture, Interior Design, Commercial Spaces, Renovation & Redesign, Spatial Consultation) with inclusions and engagement notes |
| **Contact** | `contact` | Consultation enquiry form — name, email, project type, budget range, preferred contact method, project description |

### Conceptual projects
Six original conceptual studies — **The Solstice Residence, The Monolith House, The Stillwater Retreat, The Urban Courtyard, The Atelier Loft, The Stone Pavilion** — each with original editorial copy covering overview, objectives, materials and approach. Every project is labelled **"Conceptual Study"** and the site states clearly that these are not completed client commissions (hero-adjacent note, project info panel, footer).

### Signature interactions
- Smooth navigation with transparent-to-solid header on scroll; mobile drawer menu
- Subtle scroll reveals via `IntersectionObserver`
- Image hover zooms and editorial italic hover states
- Project filtering with animated state
- Image gallery lightbox (keyboard: Esc / ← / →, prev/next, counter)
- Responsive navigation and layouts (mobile → tablet → desktop)
- Accessible: skip link, ARIA labels, `aria-pressed`/`aria-expanded`, focus-visible states, semantic landmarks

---

## 3. Contact Form — Demonstration Only

The consultation form is **clearly labelled as a demonstration** (banner above the form, notice on the success screen, and footer note). On submit it validates client-side (name, email format, description length) and shows a success state. **No data is transmitted, stored or shared** — there is no backend, no analytics on form content, and the code comment marks the submit handler accordingly.

---

## 4. Technical Standards

- **Stack:** React 19 + TypeScript + Vite + Tailwind CSS v4
- **Responsive:** mobile-first layouts, tested breakpoints at 375 / 768 / 1024 / 1440px
- **SEO:** descriptive `<title>`, meta description, keywords, author, Open Graph + Twitter card metadata in `index.html`
- **Accessibility:** semantic structure (`header`, `main`, `footer`, `nav`, `article`, `address`, `fieldset`), skip-to-content link, keyboard-operable cards and lightbox, sufficient contrast on ivory/charcoal pairings
- **Performance:** lazy-loaded imagery, CDN-optimised image URLs, no heavy animation libraries, single-file build via `vite-plugin-singlefile`
- **Build:** `npm run build` produces a clean production bundle in `dist/`

---

## 5. Getting Started

```bash
npm install
npm run dev      # local development (http://localhost:5173)
npm run build    # production build → dist/
npm run preview  # preview the production build
```

---

## 6. Deployment

### GitHub
```bash
git init
git add .
git commit -m "FORME — architecture studio concept by IAD Tech Limited"
git branch -M main
git remote add origin https://github.com/<your-username>/forme.git
git push -u origin main
```

### Vercel (recommended)
1. Push the repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) → import the repository.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Deploy — the site is fully static and requires no environment variables.

### Alternative — Netlify / GitHub Pages
- **Netlify:** drag-and-drop the `dist/` folder, or connect the repo with build command `npm run build`, publish directory `dist`.
- **GitHub Pages:** run `npm run build`, then publish the `dist/` folder with a static host action (e.g. `peaceiris/actions-gh-pages`).

> No live URL is claimed in this document — add the deployed URL here after deployment.

---

## 7. Testing & Verification

- Production build verified with `npm run build` (TypeScript + Vite, no errors).
- Responsive layouts checked across mobile, tablet and desktop widths.
- Navigation, filters, accordion, lightbox (including keyboard controls) and form validation exercised manually.
- All imagery loads from optimised CDN URLs; broken-image risk is limited to the Pexels CDN.

### Incomplete / future work
- Form backend (intentionally omitted — demonstration only).
- CMS integration for projects (currently a typed data file in `src/data/projects.ts`).
- Real photography licensing for a production launch (current images are Pexels stock used as placeholders for conceptual studies).
- Multi-language support and a blog/journal section.

---

## 8. Credits

- **Concept & build:** IAD Tech Limited — *Digital concept by IAD Tech Limited.*
- **Photography:** Pexels contributors (see image alt credits in source).
- FORME is a fictional studio. All projects, team roles and contact details are illustrative.
