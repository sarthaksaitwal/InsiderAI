# InsiderAI website

Marketing website for InsiderAI: research, consultancy, SaaS and content.

```
website/
  client/   React 19 + Vite + Tailwind CSS v4 + React Router + Motion
  server/   Node.js + Express 5 REST API
```

The two apps are independent. In development the Vite dev server proxies `/api` to the Express server, so there are no CORS issues locally.

## Prerequisites

- Node.js 20 or newer (developed on Node 24)
- npm 10 or newer

## Installation

```bash
npm run install:all          # installs client and server dependencies
cp server/.env.example server/.env
cp client/.env.example client/.env   # optional in development
```

## Running with Docker

Requires Docker Desktop (or Docker Engine with the Compose plugin).

```bash
docker compose up -d --build     # build and start both containers
# open http://localhost:8080
docker compose logs -f server    # follow API logs (contact submissions appear here)
docker compose down              # stop and remove the containers
```

How it fits together:

```
browser ──► client container (nginx, port 8080)
              ├─ serves the built React site, falls back to index.html for app routes
              └─ /api/* ──► server container (Express, port 5000, internal only)
```

- The API is not published to the host; it's reachable only through nginx, so the site and API share one origin and need no CORS setup.
- Both containers run as non-root users. The server's filesystem is read-only, and both have health checks. The client waits for the server to be healthy before starting.
- nginx gzips responses, caches hashed `/assets/` for a year, and adds basic security headers.
- Optional overrides go in a root `.env` (see `.env.example`): `CLIENT_PORT`, `VITE_API_URL`, `CLIENT_ORIGIN`, `FORM_RATE_LIMIT`. Rebuild after changing `VITE_API_URL`, because it is baked in at build time.
- Contact and newsletter data is still held in memory, so it is lost whenever the server container restarts or is recreated.

## Running in development

Use two terminals:

```bash
npm run dev:server   # API on http://localhost:5000 (restarts on file changes)
npm run dev:client   # site on http://localhost:5173
```

Or run each app directly: `npm run dev` inside `client/` or `server/`.

## Production build

```bash
npm run build          # outputs client/dist (static files, host anywhere)
npm run start:server   # runs the API
```

Set `VITE_API_URL` at build time to the API's public URL, and set `CLIENT_ORIGIN` on the server to the site's URL so CORS allows it. The client uses browser routing, so the static host must serve `index.html` for unknown paths (a "SPA fallback" rule).

## Environment variables

### server/.env

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `5000` | Port the API listens on |
| `NODE_ENV` | `development` | `production` hides internal error messages |
| `CLIENT_ORIGIN` | `http://localhost:5173` | Comma-separated origins allowed by CORS |
| `FORM_RATE_LIMIT` | `20` | Contact/newsletter requests allowed per IP per 15 minutes |

### client/.env

| Variable | Purpose |
| --- | --- |
| `VITE_API_URL` | API base URL for production builds. Leave empty in development. |
| `VITE_DEV_API_TARGET` | Where the dev proxy sends `/api` (default `http://localhost:5000`) |

## API endpoints

All responses are JSON. Success: `{ data, meta? , message? }`. Failure: `{ error: { message, fields? } }`.

| Method | Path | Notes | Storage |
| --- | --- | --- | --- |
| GET | `/api/health` | Server status and uptime | — |
| GET | `/api/projects` | Query: `category` (`saas-product`, `custom-software`, `research`), `status` (`live`, `delivered`, `ongoing`) | Static data |
| GET | `/api/projects/:slug` | Full project plus `related` | Static data |
| GET | `/api/articles` | Query: `category`, `q` (search), `limit` (1–50) | Static data |
| GET | `/api/articles/:slug` | Full article plus `related` | Static data |
| POST | `/api/contact` | Body: `fullName`, `email`, `company?`, `areaOfInterest`, `service?`, `description` | **In memory only** |
| POST | `/api/newsletter` | Body: `email`. Returns `201` when new, `200` if already subscribed | **In memory only** |

Validation runs in the browser (instant feedback) and again on the server (the source of truth). Invalid input returns `400` with a `fields` object mapping each field to a message. Form endpoints are rate-limited.

## Current limitations — read before launch

**No database yet.** This is deliberate until the database decision is made.

- **Contact submissions and newsletter sign-ups are held in server memory and are lost when the server restarts.** Nothing is emailed yet. In development each contact submission is logged to the server console.
- Newsletter duplicate detection only works within one server run.
- Projects and articles are read from `server/src/data/*.js`.

**Placeholder content that needs real information:**

| What | Where to update |
| --- | --- |
| Contact email, location | `client/src/content/site.js` (`site.email`, `site.location`) |
| Social links (LinkedIn, Instagram, X, YouTube) | `client/src/content/site.js` (`socials[].url`) |
| The 10+ Instagram pages (handle, topic, URL) | `client/src/content/site.js` (`instagramPages`) |
| Project problem, solution, features, tech stack, screenshots | `server/src/data/projects.js` (fields set to `null` show “To be added”) |
| Articles — all six are **sample content** and are labelled as such on the site | `server/src/data/articles.js` |
| Team photos | `CultureSection.jsx` and `AboutPage.jsx` placeholders |

Please also confirm the pharmaceutical project's category: it's currently listed as custom software.

## Adding a database later

Storage is isolated behind repositories in `server/src/repositories/`. Each repository is a plain object of async methods:

- `projects`: `findAll({ category, status })`, `findBySlug(slug)`
- `articles`: `findAll({ category, query, limit })`, `findBySlug(slug)`
- `contact`: `create(data)`, `findAll()`
- `newsletter`: `findByEmail(email)`, `create(email)`

To switch storage, add e.g. `repositories/postgres/contact.repository.js` with the same methods, then change the factories in `repositories/index.js`. Controllers, services and the frontend do not change. Add a unique index on newsletter email when you do.

## Future admin dashboard

The API is organised so an admin area can be added without restructuring:

- Add authenticated routes (e.g. `/api/admin/*`) with server-side sessions or signed tokens and role checks in middleware. Never rely on hiding UI for security.
- Reuse the existing services; add `create/update/delete` methods to the repositories.
- `contact.findAll()` already exists for an inquiries view.

## Frontend structure

```
client/src/
  components/
    common/       Button, PillarGlyph, Placeholder, StatusBadge, States, ArticleCover, ProjectVisual, PageMeta
    layout/       Layout (skip link, route focus), Section, Footer
    navigation/   Navbar, MobileMenu, Logo
    cards/        PillarCell, ProjectCard, ProjectRow, ArticleCard
    forms/        Field primitives, ContactForm, NewsletterForm
    sections/     home/, pillar/, shared/ — page sections composed by pages
  content/        Site copy and facts (pillars, approach, navigation, taxonomy)
  hooks/          useAsync (loading/error/retry with request cancellation)
  pages/          One file per route; pages are lazy-loaded
  routes/         AppRoutes
  services/       apiClient (fetch, timeout, error normalisation) and endpoint functions
  styles/         Design tokens (@theme) and base styles
  utils/          Validation and formatting
```

### Design system

- **Colour:** pure black background, off-white text, and one identity colour per pillar — Research `#9B7BFF`, Consultancy `#4D8BFF`, SaaS `#BDF23C`, Content `#FF7AB8`. Pillar colours mark which pillar something belongs to; they're not decoration.
- **Type:** Bricolage Grotesque (headings) and Geist (body), self-hosted via Fontsource.
- **Signature element:** the homepage “perspective field” (`PerspectiveField.jsx`) — four depth layers, one per pillar, that only form the word *insiderAI* from the right viewpoint. Pointer movement or the “Shift perspective” button changes the view. It is static for visitors who prefer reduced motion.
- **Motion:** Motion for React (`motion/react`), with `MotionConfig reducedMotion="user"` at the root. Motion is used for responses to user actions (menu, filters, tabs, form states) plus the one hero intro.
