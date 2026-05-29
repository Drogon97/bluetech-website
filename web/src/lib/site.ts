/** Production site URL — set NEXT_PUBLIC_SITE_URL on Vercel */
export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (configured) return configured;

  const vercel = process.env.VERCEL_URL?.replace(/\/$/, "");
  if (vercel) return `https://${vercel}`;

  return "http://localhost:3000";
}

/** Calendly embed URL — only when explicitly configured */
export function getCalendlyUrl(): string | null {
  const url =
    process.env.NEXT_PUBLIC_CALENDLY_EMBED_URL ??
    process.env.NEXT_PUBLIC_CALENDLY_URL;
  return url?.replace(/\/$/, "") || null;
}
