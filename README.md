# Kaushaindra Kumar · Engineering Portfolio

A static Next.js portfolio with React, TypeScript, custom CSS, Lucide icons and Motion. It runs independently of the DataScout.AI application.

## Local development

Use Node.js 22.18 or later. From this folder:

```sh
npm ci
npm run dev
```

Open http://localhost:3000. On Windows with PowerShell script execution disabled, use `npm.cmd` in place of `npm`.

```sh
npm run lint
npm run build
npm run typecheck
npx playwright install chromium
npm test
npm start
```

The build creates `out/`. The preview server binds to loopback on port 3000. Set `PORT` to change it. Set `PLAYWRIGHT_CHROME_PATH` to use an installed Chromium-compatible browser. Playwright serves the export independently on port 4173.

## Architecture and content

- `app/` contains the homepage, case studies, About, Recruiter and Contact routes, metadata and the custom 404.
- `content/portfolio.ts` holds profile details, project evidence, links, skills, credentials and education. Graduate education and additional experience have confirmation gates.
- `components/` contains the filterable showcase, design primitives, keyboard navigation, local assistant and contact form.
- `public/` contains the portrait and actual NexusQueue screenshots.
- `tests/` covers interaction, overflow at six widths, both themes, console errors and automated accessibility. GitHub Actions builds and runs the suite.

## Configuration and deployment

Copy `.env.example` to `.env.local` for local testing. Set host build variables in the hosting dashboard when deploying.

| Build variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public HTTPS origin for canonical links, sitemap and social cards. |
| `NEXT_PUBLIC_CONTACT_ENDPOINT` | Optional verified Formspree form URL. With an empty value, the form opens an email draft. |

Use a new repository dedicated to this portfolio. The checked-in Vercel configuration uses the Other preset to serve the static export from `out/`. Any static host that serves directory indexes, preserves trailing slashes and serves `404.html` for unknown paths can host the same output. Set the canonical host and rebuild after a domain change.

For Formspree, verify the recipient address in the provider dashboard and configure spam filtering and domain restrictions before using the endpoint publicly. The portfolio sends submissions directly to the configured provider. Use a test inquiry to confirm inbox receipt for that configuration.

See the [release runbook](DEPLOYMENT.md) and [security notes](SECURITY.md).
