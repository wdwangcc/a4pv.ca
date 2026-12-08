# A4PV.ca

NGO marketing website, built with Next.js (App Router), TypeScript, and Tailwind CSS,
exported as a fully static site.

## Pages

- `/` — Home
- `/about` — Mission, values, team
- `/programs` — Programs/services overview
- `/donate` — Donate / get involved
- `/news` — News & updates
- `/contact` — Contact info and message form (placeholder, not wired to a backend)

All copy is placeholder content — edit the files under `app/` and `components/` to
replace it with real organization details.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
```

This produces a static export in `out/`, since `next.config.ts` sets
`output: "export"`.

## Deploying to Cloudflare Pages

1. Push this repository to GitHub.
2. In the Cloudflare dashboard, create a new Pages project connected to this repo.
3. Build settings:
   - Build command: `npm run build`
   - Build output directory: `out`
4. Set the custom domain to `a4pv.ca` once the project is live.

No `wrangler.toml` or Workers functions are needed for this static site. If the site
later needs server-side logic (e.g. a working contact form), that can be added as a
Cloudflare Pages Function without changing the rest of the setup.
