# Production Readiness Checklist

Suggestions for taking the Dehy Crops site to production.

### At a glance

1. **Analytics & monitoring** — GA/Plausible, Sentry, uptime.
2. **Forms** — Contact and newsletter wired to a real backend; spam protection (e.g. reCAPTCHA).
3. **SEO & performance** — OG/Twitter meta, sitemap/robots, image and caching strategy.
4. **Security** — HTTPS, security headers, rate limiting, env vars.
5. **Content** — Backups, optional CMS, Privacy/Terms if you collect data.
6. **Deployment** — Hosting, domain, env per environment.
7. **Optional later** — Site search, i18n, quote/RFQ flow, testimonials, live chat.

---

## 1. **Analytics & monitoring**

- [ ] **Analytics**: Add Google Analytics 4, Plausible, or similar to track page views, events (e.g. “Read more”, “Contact”, “Request quote”), and conversions.
- [ ] **Error monitoring**: Use Sentry (or similar) for front-end and, if you add one, back-end error tracking and performance.
- [ ] **Uptime**: Use a simple uptime checker (e.g. UptimeRobot) to alert if the site goes down.

---

## 2. **Forms & contact**

- [ ] **Contact form**: The form is already wired to **Resend** (`/api/contact`). To send mail **directly** (no email client): set `RESEND_API_KEY` and `CONTACT_TO_EMAIL` in `.env.local` (see `.env.example`). Without these, the form falls back to opening the user’s mail app (mailto).
- [ ] **Newsletter**: Wire the footer newsletter to a real provider (e.g. Mailchimp, ConvertKit, Resend) and handle double opt-in and privacy copy where required.
- [ ] **Spam**: Add reCAPTCHA or similar to contact/newsletter forms to reduce spam and abuse.

---

## 3. **SEO & performance**

- [ ] **SEO**: You already have metadata and structure; consider Open Graph and Twitter card meta tags for sharing, and a `sitemap.xml` (and `robots.txt`) if not already in place.
- [ ] **Images**: Ensure product and gallery images use Next.js `Image` with sensible `sizes`; consider WebP/AVIF and a CDN for static assets.
- [ ] **Caching**: Set cache headers for static assets and consider ISR or revalidation for data-driven pages (e.g. blog, projects) if you move to a CMS or API.

---

## 4. **Security & reliability**

- [ ] **HTTPS**: Serve the site over HTTPS only (handled by your host; e.g. Vercel, Netlify).
- [ ] **Headers**: Add security headers (CSP, X-Frame-Options, etc.) via Next.js config or your host.
- [ ] **Rate limiting**: If you add API routes for forms or other actions, add rate limiting to prevent abuse.
- [ ] **Env vars**: Keep API keys and secrets in environment variables; never commit them.

---

## 5. **Content & data**

- [ ] **Backups**: Back up any JSON/data files and, if you add a database or CMS, ensure regular backups and a restore process.
- [ ] **CMS (optional)**: For blog, team, case studies, or products, consider a headless CMS (e.g. Sanity, Strapi, Contentful) so non-developers can update content without code deploys.
- [ ] **Legal**: Add or link to Privacy Policy and Terms of Use if you collect emails or personal data (e.g. contact, newsletter).

---

## 6. **Infrastructure & deployment**

- [ ] **Hosting**: Deploy on Vercel, Netlify, or similar with automatic builds from your repo.
- [ ] **Domains**: Point your production domain to the host and configure redirects (e.g. www → non-www or vice versa).
- [ ] **Env**: Use separate env configs for development and production; keep production URLs and API keys only in production env.

---

## 7. **Optional features for later**

- [ ] **Search**: Site search (e.g. Algolia, or static search over blog/products) for better discovery.
- [ ] **Multi-language**: If you target multiple regions, plan for i18n (e.g. next-intl) and translated content.
- [ ] **Quotes / RFQ**: A simple “Request for quote” flow with product/quantity selection and submission to email or CRM.
- [ ] **Testimonials**: A dedicated section or modal for customer quotes, with consent and attribution.
- [ ] **Live chat / support**: Optional chat or support widget for B2B visitors.

---

Use this list as a living checklist: tick items as you implement them and add project-specific notes where needed.
