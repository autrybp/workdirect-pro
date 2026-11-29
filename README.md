# WorkDirect

A job marketplace for the MENA region: employers post verified jobs, and job seekers search, apply and contact them directly on WhatsApp or by email.

CSCI426 Advanced Web Programming, Project Phase 1 (front end), Fall 2026. Built by Yousuf Younes.

## Tech stack

- **React 19** with **Vite**
- **React Router 7** for page routing, including the dynamic job page `/jobs/:id`
- **Tailwind CSS 4** for a responsive, mobile-first design
- **localStorage** for saved jobs, applications and posted jobs (Phase 1 has no backend)
- Hosted on **Cloudflare Workers** (static assets, configured in `wrangler.jsonc`)

Phase 2 adds Node.js + Express, PostgreSQL and JWT login. All data access already goes through `src/services/jobService.js`, so only that file needs to change to call the API.

## Pages

| Route | Page |
|---|---|
| `/` | Home: search, categories, latest jobs |
| `/about` | About: problem, goals, team |
| `/features` | Features and Phase 2 roadmap |
| `/jobs` | Job search with filters (kept in the URL) |
| `/jobs/:id` | **Dynamic** job detail page with apply form and WhatsApp contact |
| `/post-job` | Post a job form with validation |
| `/dashboard` | My Jobs: saved jobs and applications |
| `/contact` | Contact form |
| `*` | 404 page |

## Run it locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

```bash
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Project structure

```
src/
  components/   Reusable UI (Navbar, Footer, JobCard, FormField, …)
  data/         Sample companies and jobs (fictional)
  hooks/        useSavedJobs (bookmarks shared across components)
  pages/        One file per route
  services/     jobService.js: the data layer (becomes API calls in Phase 2)
  utils/        Formatting helpers
```
