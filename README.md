# ANKIT.DEV — Personal Developer Portfolio

Premium interactive developer portfolio for **Ankit Vishwakarma** (B.Tech CSE — IoT & Blockchain, Babu Banarasi Das University, Lucknow), built with React, Vite, Tailwind CSS, Framer Motion, Three.js / React Three Fiber, and live GitHub API integration.

## Key Features
- **Interactive 3D Hero**: Mouse-reactive cyber-mechanical core built with React Three Fiber & Drei, lazy-loaded with WebGL ErrorBoundary and fallback visual.
- **Dark & Light Mode**: Persistent theme toggle (defaults to Dark Mode).
- **Custom Cursor & Loader**: Desktop-only magnetic cursor with contextual labels and a skippable animated boot loader. Respects `prefers-reduced-motion`.
- **Distinct Project Identities**: 10 projects with unique domain-authentic illustrative visuals, category filters, transparent status badges (`Completed`, `Prototype`, `Award Winner`, `Concept / Planned`), and dedicated `/projects/:slug` detail pages.
- **Live GitHub Integration**: Fetches live public profile & repositories from `https://api.github.com/users/AnkitVishwa11` with `sessionStorage` caching, language distribution bar, and graceful rate-limit fallback.
- **Validated Contact Form**: Configurable EmailJS delivery (honestly reports when unconfigured — never fakes success).
- **Responsive Design**: Engineered for 1920px, 1366px, 1024px, 768px, 390px, and 360px viewports with zero horizontal overflow.

## Customization
All portfolio content lives in `src/data/`:
- `src/data/profile.js` — name, bio, education dates, email, social links, resume path, availability toggle.
- `src/data/skills.js` — 9 interactive skill categories.
- `src/data/projects.js` — projects, categories, status tags, GitHub/live URLs, visual identifiers.
- `src/data/achievements.js` — UTKARSH 2025 & Atomberg Challenge entries.
- `src/data/certifications.js` — certificate gallery items and asset paths.

### Adding Assets
- Resume PDF → `public/resume/Ankit_Vishwakarma_Resume.pdf` (then set `isPlaceholderMissing: false` in `src/data/profile.js`).
- Real project screenshots → `public/projects/`
- Certificate images → `public/certificates/`

### Enabling Real Contact Form Delivery
1. Copy `.env.example` to `.env`.
2. Fill in `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY`.

## Scripts
```bash
npm install
npm run dev      # Start local dev server
npm run build    # Build production bundle
npm run preview  # Preview production build locally
```
