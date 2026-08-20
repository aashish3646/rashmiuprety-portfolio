# Rashmi Uprety — Official Portfolio Website

The official website of **Rashmi Uprety**, actor, theatre artist, and cultural practitioner. Built as a production-ready, performant, accessible React application.

---

## Tech Stack

| Layer         | Technology             |
| ------------- | ---------------------- |
| Framework     | React 19               |
| Build Tool    | Vite 6                 |
| Language      | TypeScript 5 (strict)  |
| Styling       | Tailwind CSS v4        |
| Routing       | React Router v7        |
| Animation     | Framer Motion + GSAP   |
| Smooth Scroll | Lenis                  |
| SEO           | React Helmet Async     |
| Linting       | ESLint 9 (flat config) |
| Formatting    | Prettier               |
| Git Hooks     | Husky + lint-staged    |

---

## Getting Started

### Prerequisites

- Node.js ≥ 20
- npm ≥ 10

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Opens at [http://localhost:5173](http://localhost:5173)

### Available Scripts

| Script                 | Description                      |
| ---------------------- | -------------------------------- |
| `npm run dev`          | Start dev server                 |
| `npm run build`        | Production build                 |
| `npm run preview`      | Preview production build         |
| `npm run lint`         | Run ESLint                       |
| `npm run lint:fix`     | Fix auto-fixable lint errors     |
| `npm run format`       | Format all files with Prettier   |
| `npm run format:check` | Check formatting without writing |
| `npm run type-check`   | TypeScript type check (no emit)  |

---

## Environment Variables

Copy `.env.production.example` to `.env.local` for local development:

```bash
VITE_APP_TITLE="Rashmi Uprety — Official Website"
VITE_APP_URL=https://rashmiuprety.com.np
VITE_API_BASE_URL=https://api.rashmiuprety.com.np/api
VITE_CONTACT_EMAIL=contact@rashmiuprety.com.np
```

> **Note**: All `VITE_*` environment variables are exposed to the client bundle. Never store secret keys or private credentials in them.

---

## Deployment Architecture

The intended deployment architecture:

```
GitHub Repository
   ↓
Vercel (Automatic Deployment via build command: npm run build)
   ↓
Cloudflare DNS (CNAME record pointing rashmiuprety.com.np to Vercel)
   ↓
https://rashmiuprety.com.np
```

### Vercel SPA Routing Configuration

Client-side routes (`/about`, `/work`, `/theatre`, `/gallery`, `/showreel`, `/contact`) are handled by `vercel.json` rewrites to prevent 404s on direct navigation or refresh:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

---

## Design System

| Token           | Value                      |
| --------------- | -------------------------- |
| Background      | `#FFFFFF` (White)          |
| Surface         | `#F5F3F0` (Off-white)      |
| Text            | `#1A1714` (Dark Charcoal)  |
| Accent (Gold)   | `#B8924A`                  |
| Font — Headings | Cormorant Garamond (serif) |
| Font — Body     | Inter (sans-serif)         |

---

## Quality & Standards

- **Strict TypeScript**: `noImplicitAny: true`, `strict: true`. No `any` types used.
- **Clean ESLint**: Zero errors, zero warnings.
- **Accessibility**: Semantic HTML5 tags, full keyboard nav support, screen reader labels, contrast compliance, and reduced-motion rules.
- **SEO & Social Sharing**: Complete Open Graph, Twitter Cards, Schema.org Person JSON-LD, sitemap.xml, and robots.txt targeting `https://rashmiuprety.com.np`.

---

## License

All rights reserved © Rashmi Uprety
