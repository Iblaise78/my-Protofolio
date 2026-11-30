# Blaise Impoze: Portfolio

> Engineering Digital Solutions. Supporting Business Growth. Driving Innovation.

The personal portfolio of **Blaise Impoze**: Software Engineer, Full-Stack Web Developer, Business Development Officer and ICT Professional (Kigali, Rwanda).

Built with **Next.js 16 (App Router)**, React 19, TypeScript (strict), Tailwind CSS v4, Framer Motion and Lucide.

## Features

- Single-page home with anchored sections: Hero, About, Skills, Business Development & Strategic Operations, Projects, Experience, Education & Certifications, Services, GitHub, Achievements & Interests, Testimonials (hidden when empty), Contact
- `/projects` gallery with category filters, and `/projects/[slug]` detail pages (statically generated) with a keyboard-accessible screenshot lightbox (Esc / ← / →)
- Dark/light theme (default dark, persisted, no flash on load)
- Live GitHub repositories (server-side fetch, cached 6 h) with a static fallback
- Contact form: Zod validation on the client and server, honeypot, rate limiting, Resend delivery, and a `mailto:` fallback when email isn't configured
- SEO: per-page metadata, Open Graph and Twitter images, `sitemap.xml`, `robots.txt`, JSON-LD `Person` schema
- Accessibility: skip link, visible focus states, ARIA labelling, reduced-motion support, one `h1` per page
- Missing images render as clearly labelled placeholders. Real files appear automatically once added.

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in values (optional for local dev)
npm run dev                  # http://localhost:3000
```

Other scripts: `npm run build`, `npm start`, `npm run lint`, `npm run typecheck`.

## Editing content

All content lives in typed files in `src/data/`, so you never need to edit components:

| File | Content |
|---|---|
| `site.ts` | Name, titles, contact details, social links, intro, About text, nav, CV and photo paths |
| `projects.ts` | Projects (status, summary, problem, features, tech, links, images) |
| `skills.ts` | Skill groups |
| `business.ts` | Business development capabilities and the "how they complement" table |
| `experience.ts` | Work experience timeline |
| `education.ts` | Education |
| `certifications.ts` | Certificates (only listed items render) |
| `services.ts` | Services |
| `achievements.ts` | Achievements and professional interests |
| `testimonials.ts` | Testimonials (section hidden while empty) |
| `github.ts` | Featured repo names, description overrides, fallback list |

Any string starting with `TODO:` is treated as missing and shown as **"Coming soon"** in the UI. Search the codebase for `TODO` to find everything that still needs real content.

### Profile photo and CV

- Photo: `public/images/profile/blaise-impoze.jpg` (square, ≥ 800×800)
- CV: `public/documents/Blaise-Impoze-CV.pdf`. While this file is missing, the hero button reads **Request CV** and opens an email. Once the file exists it becomes **Download CV**.

### Adding a project

1. Add an entry to `projects` in `src/data/projects.ts` with a unique `slug`.
2. Create `public/images/projects/<folder>/` and point `coverImage` / `images` at it.
3. Set `status` truthfully: `completed | in-progress | prototype | academic | planned`.
4. Set `featured: true` to show it near the top of the home page gallery.
5. Optional richer detail-page content:
   - `overview`: an array of paragraphs (falls back to `summary` when omitted)
   - `problem`: separate paragraphs with a blank line
   - `objectivesIntro`: a lead sentence shown above the `objectives` list
   - `role` + `contributions`: a role summary, then `{ title, text }` items rendered as cards

### Adding screenshots

Each project folder uses these standard filenames:

```
cover.png               card + detail page hero (16:10 or wider)
dashboard-overview.png  dashboard screenshot
key-feature.png         key functionality
interface-1.png         extra interface screen (add interface-2.png etc. and matching entries)
```

Drop the files in and rebuild. Blur placeholders are generated automatically with `sharp`. To add more screenshots, add entries to the project's `images` array.

## Environment variables

| Variable | Required | Description |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Recommended | Production URL for metadata, sitemap and OG tags (no trailing slash) |
| `RESEND_API_KEY` | For contact form | Resend API key (server-side only) |
| `CONTACT_TO_EMAIL` | For contact form | Inbox that receives messages |
| `CONTACT_FROM_EMAIL` | For contact form | Sender, on a domain verified in Resend (e.g. `Portfolio <contact@yourdomain.com>`) |
| `GITHUB_TOKEN` | Optional | Raises GitHub API rate limits. A read-only public token is enough. |

Without the Resend variables, the form still validates but returns a friendly message with an "Email me directly" link. Secrets are only read in server code. Never prefix them with `NEXT_PUBLIC_`.

> The rate limiter is in-memory (per server instance). For strict limits on serverless, swap in a shared store such as Upstash Redis.

## Deploying to Vercel

1. Push the repository to GitHub (`github.com/Iblaise78`).
2. In Vercel: **Add New → Project**, then import the repo. The framework is detected as Next.js.
3. Add the environment variables above under **Settings → Environment Variables**.
4. Deploy. After adding a custom domain, update `NEXT_PUBLIC_SITE_URL` and redeploy.

## Project structure

```
src/
  app/            routes: page, projects/, projects/[slug]/, api/contact/, not-found,
                  sitemap, robots, opengraph-image, icon.svg
  components/     layout/, sections/, projects/, ui/
  data/           all editable content
  lib/            github.ts, validation.ts, assets.ts, utils.ts
  types/          shared TypeScript types
public/
  images/{profile,projects/*}/   certificates/   documents/
```
