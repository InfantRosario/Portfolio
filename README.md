# IR.dev portfolio

Next.js (App Router) + TypeScript + Tailwind CSS v4 + Motion.

## Run locally
```bash
npm install
npx playwright install chromium   # first time only
npm run dev                        # http://localhost:3000
npm run typecheck
npm run test:e2e
npm run build && npm start         # production check
```

## Edit content
Everything lives in `config/site.ts`. Items set to `PLACEHOLDER` show a visible placeholder until you fill them in.
Images go in `public/` (this project uses `public/project/`). Reference them as `/project/<file>`.

## Contact form (Resend)
1. Create a Resend API key with **Sending access**.
2. Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`.
3. Restart `npm run dev`.

## Deploy to Vercel
1. Push the project to GitHub (`.env.local` is git-ignored: never commit it).
2. Import the repo at vercel.com/new. Framework preset: Next.js. No build settings needed.
3. Add Environment Variables (Project Settings -> Environment Variables): `RESEND_API_KEY`
   (and optionally `CONTACT_TO`, `CONTACT_FROM`, `GITHUB_TOKEN`, `NEXT_PUBLIC_SITE_URL` for a custom domain).
4. Deploy. Then send a test message from the live form.
5. Optional: set `site.resumeUrl` after adding a PDF to `public/`, and `site.url` if you use a custom domain.

Notes: the contact route's rate limiter is in-memory (per server instance). It is a basic safeguard, not a guarantee.
The Resend test sender (`onboarding@resend.dev`) only delivers to the email you signed up to Resend with.
