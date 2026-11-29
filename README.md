# Abni Basit — Full-Stack Developer Portfolio

Personal portfolio for Abni Basit, a full-stack web developer based in Jakarta, Indonesia. It brings together selected work, technical case studies, professional experience, community events, and public GitHub activity.

**[Visit the portfolio](https://www.abnibasit.me)** · [GitHub](https://github.com/abnibsth) · [LinkedIn](https://www.linkedin.com/in/abni-basit-munawar-47210a286/)

## What's on the site

- **Home (`/`)** — selected work, an about section, a tech-event photo gallery, skills, experience, GitHub activity, contact links, and a downloadable CV.
- **Project archive (`/projects`)** — the full collection of projects, including work not featured on the homepage.
- **Case studies (`/projects/[slug]`)** — statically generated pages covering the problem, solution, individual contributions, and, where available, results, technical decisions, and screenshots.
- **Interface preferences** — switch between English and Indonesian across the homepage, project archive, case studies, and preview controls. The browser remembers the selected language and light/dark theme. Content inside external embeds and text supplied by GitHub stay in their original language.

### Projects

| Project | What it does |
| --- | --- |
| Kulkas Berisi | Suggests recipes from leftover ingredients to help reduce food waste. |
| NgopiGo | Lets customers order coffee online to avoid waiting in line. |
| Cek API | Checks API key status, quota, rate limits, and latency. |
| Pelita Hati | Digitizes Posyandu records to support child growth monitoring and stunting prevention. |

## Tech stack

- **Application:** Next.js 16 App Router, React 19, and TypeScript.
- **Styling:** Tailwind CSS 4 and CSS design tokens, with a circular theme transition in browsers that support the View Transitions API.
- **Integrations:** GitHub REST API for public profile and repository data, `ghchart.rshah.org` for the contribution graph, and CounterAPI v2 for the footer visit count. GitHub requests are cached with a one-hour revalidation interval; profile and repository data have a local fallback.
- **Analytics and SEO:** Vercel Web Analytics, optional Google Analytics 4, Open Graph metadata, structured data, `sitemap.xml`, and `robots.txt`.

## Run locally

Use **Node.js 20.19 or later** and npm. A current Node.js LTS release is recommended.

```sh
git clone https://github.com/abnibsth/portofolio-abni.git
cd portofolio-abni
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). No API keys are required to start. Next.js fetches the site's Google Fonts during development and build, so those steps need network access.

### Optional environment variables

Create `.env.local` in the project root only if you need to override the defaults. Do not commit this file or share your GitHub token.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Base URL for canonical links, Open Graph metadata, and the sitemap. Defaults to `https://www.abnibasit.me`; use `http://localhost:3000` if you want to inspect local metadata. |
| `GITHUB_TOKEN` | Server-only token for authenticated GitHub REST API requests and a higher rate limit. If omitted, the app requests public data without authentication. |
| `NEXT_PUBLIC_GA_ID` | GA4 measurement ID (for example, `G-XXXXXXXXXX`). The GA4 script is not loaded if this variable is unset. |

**Visitor counter:** The workspace and counter are configured in [`components/ui/visitor-counter.tsx`](components/ui/visitor-counter.tsx). The browser can increment the configured counter during local testing too. If you reuse this project, configure a separate public CounterAPI v2 counter or remove the counter from the footer.

### npm commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run build` | Create a production build. |
| `npm start` | Serve the production build after `npm run build`. |
| `npm run lint` | Run ESLint. |
| `npm run typecheck` | Check TypeScript without emitting files. |
| `npm run test:e2e` | Run the preview and language-switch browser tests. Install Chromium first with `npx playwright install chromium`. |
| `npm run format:check` | Check formatting with Prettier. |
| `npm run format` | Apply Prettier formatting across the repo. |

## Where to update content

| File or folder | What to update |
| --- | --- |
| [`data/site.ts`](data/site.ts) | Identity, contact details, GitHub username, SEO defaults, and CV settings. |
| [`data/projects.ts`](data/projects.ts) | Case studies, project links, and images. Set `featured: true` to show a project on the homepage. New slugs are included in the sitemap automatically. |
| [`data/project-copy-id.ts`](data/project-copy-id.ts) | Indonesian case studies and project summaries. The English copy and image descriptions are in `data/projects.ts`. |
| [`data/translations.ts`](data/translations.ts), [`data/project-labels.ts`](data/project-labels.ts) | English and Indonesian interface text, including project and preview labels. |
| [`data/about.ts`](data/about.ts), [`data/experience.ts`](data/experience.ts), [`data/skills.ts`](data/skills.ts) | Event gallery entries, work history, and skill groups. |
| [`data/github-fallback.ts`](data/github-fallback.ts) | Fallback profile and repositories, plus the order of pinned repositories. |
| [`public/images/`](public/images/) | Profile, event, and project images. |
| [`public/resume/`](public/resume/) | CV PDFs. Replace `abni-basit-cv.pdf`, or update `site.resume.path` in `data/site.ts` if the filename changes. |

Routes live in [`app/`](app/), UI and page sections in [`components/`](components/), and shared GitHub, analytics, and metadata helpers in [`lib/`](lib/).

### Project previews

Set `preview` on an entry in [`data/projects.ts`](data/projects.ts). Its `cover` is always the initial screenshot and fallback. Interactive media loads only after the visitor selects the launch button.

| `preview.type` | Configuration |
| --- | --- |
| `figma` | Set `url` to a Figma prototype share link. Visitors still need permission under the file's sharing settings. |
| `live-demo` | Set `url` to an HTTPS demo that allows iframe embedding. Keep `demoUrl` if you also want the existing header link. |
| `video` | Set `src` to a browser-playable video, such as `/videos/demo.mp4`. For videos with speech, add `captions: { src, lang, label }` with a WebVTT file. |
| `screenshot` | No extra fields. This is also the default if `preview` is omitted. |

## Deploy on Vercel

Import the repository as a Next.js project and set `NEXT_PUBLIC_SITE_URL` to the production domain if it differs from the default. Add `GITHUB_TOKEN` and `NEXT_PUBLIC_GA_ID` only if needed. Enable Web Analytics in the Vercel project if you want Vercel to collect analytics data. If deploying to a different domain, review the Google Search Console verification metadata in [`app/layout.tsx`](app/layout.tsx).
