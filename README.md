# Bluetech Agency

Premium lead-generation agency website for **Bluetech Agency** — founded by Kais Kouni.

## Project layout

```
Bluetech-Website/
├── brand/          # Official logo assets (source of truth)
├── web/            # Next.js application ← deploy this
├── assets/         # Reference / inspiration
├── content/        # Client work samples
└── inspiration/    # Design references
```

## Run locally

```bash
cd web
cp .env.example .env.local
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## What's built

| Area | Status |
|------|--------|
| Home, Services (6), Portfolio, About, Contact | ✅ |
| Lead form API + webhook/email/CRM stubs | ✅ |
| Calendly booking section | ✅ (set env URL) |
| Conversion CTAs site-wide | ✅ |
| Mobile sticky CTA bar | ✅ |
| SEO (sitemap, robots, JSON-LD) | ✅ |
| Brand logo system | ✅ |
| Vercel deploy config | ✅ |

## Deploy

See `web/README.md` for Vercel + environment variable setup.

## Contact

- Business: smma.bluetech@gmail.com
- Founder: kaiskouni@gmail.com
- Phone: (209) 318-6892
