# Bluetech Agency Website

Premium lead-generation agency site built with Next.js, React, Tailwind CSS, and Framer Motion.

## Quick start

```bash
cd web
cp .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Lead capture system

| Layer | Path | Purpose |
|-------|------|---------|
| Form UI | `src/components/shared/LeadForm.tsx` | Client form + intent + UTM |
| API | `src/app/api/leads/route.ts` | Validate, store, route |
| Integrations | `src/lib/integrations/` | Webhook, email, CRM |
| Config | `src/lib/leads/config.ts` | Env-based providers |

### Connect integrations

1. Copy `.env.example` → `.env.local`
2. Set `LEAD_NOTIFICATION_EMAIL`
3. Optional: `LEAD_WEBHOOK_URL` for Zapier/Make
4. Optional: `RESEND_API_KEY` + `EMAIL_PROVIDER=resend`
5. Optional: `CRM_PROVIDER` + `CRM_API_KEY`
6. Set `NEXT_PUBLIC_CALENDLY_EMBED_URL` for inline booking

## Deploy to Vercel

1. Push `web/` folder to GitHub (or monorepo with root `web`)
2. Import project in [Vercel](https://vercel.com)
3. Set **Root Directory** to `web` if repo is monorepo
4. Add environment variables from `.env.example`
5. Deploy

### GitHub setup

```bash
cd web
git init
git add .
git commit -m "Bluetech Agency website"
git remote add origin YOUR_REPO_URL
git push -u origin main
```

## Project structure

```
src/
├── app/api/leads/     # Lead submission API
├── components/
│   ├── conversion/    # CTABand
│   ├── shared/        # LeadForm, CalendlySection
│   └── seo/           # JsonLd
├── lib/
│   ├── leads/         # Types, validation, submit
│   └── integrations/  # Webhook, email, CRM pipeline
public/brand/          # Official logo assets
```

## Scripts

- `npm run dev` — development
- `npm run build` — production build
- `npm run start` — production server
- `npm run lint` — ESLint
