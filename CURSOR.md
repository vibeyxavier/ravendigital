# Project brief for Cursor

Read this before changing anything in this repo.

## What this is
Marketing site for **Raven Digital Marketing**, an AI search visibility (AEO) agency. It sells a free **AI Visibility Audit**: we check how often ChatGPT, Google AI Overviews, Gemini, Claude, Perplexity and Copilot name a business, then sell a monthly service to make the business the one AI recommends. Paid traffic (Meta ads, about $20/day to start) and cold email send people to the landing page.

Primary goal of every page: **qualified applications and booked audit calls.** Do not add anything that distracts from the form.

## Stack and rules
- Plain HTML, CSS and vanilla JavaScript. No framework, no build step, no npm dependencies. Keep it that way unless asked.
- Each page is self contained: CSS in a `<style>` block, JS in one `<script>` block at the end of `<body>`.
- Public settings live in `config.js` as `window.SITE_CONFIG`. Never put secrets in it.
- Secrets live in Vercel environment variables. The only one today is `LEAD_WEBHOOK_URL`, used by `api/lead.js`.
- `api/lead.js` is a Vercel Node function (ESM). It whitelists fields. If you add a form field, add its `name` to `ALLOWED_FIELDS`.
- Hosted on Vercel with `cleanUrls`, so link to `/book`, `/privacy`, `/terms` (no `.html`).

## Brand
- Name: Raven Digital Marketing. Domain: ravendigitalmarketing.com. Based in Phoenix, AZ. Founder: Xavier Major.
- Logo: `assets/raven-logo.png` (mechanical raven head, red eye). Favicon: `assets/favicon.png`.
- Light theme only. White and light grey backgrounds, charcoal text `#14161A`.
- Raven red `#C8102E` for buttons, links and accents (hover `#A50D25`).
- Green `#0F7B4F` means good (business is named). Amber `#B45309` means missing or warning.
- Fonts: Bricolage Grotesque (headings), Inter (body), both from Google Fonts.

## Copy rules (strict)
- No dashes of any kind in copy (no em dashes, no en dashes, no hyphen used as a dash).
- No choppy sentences of 1 to 3 words. No wandering thoughts.
- Plain, direct, confident. Full sentences.
- Every statistic must show its source on the page. Never invent results, testimonials, client logos or case studies. Example results must be labeled as illustrations.
- The business serves any company that wants to show up in AI search (local, professional services, ecommerce, SaaS, B2B). **Do not target home services businesses** (plumbers, HVAC, roofing, etc.).

## Pages
- `index.html`: short booking page. Logo nav, centered guarantee, sourced proof, platform strip, two tile questions plus contact fields. The form sends itself when it is valid. A blurred calendar stays locked until then. Qualified applicants (budget above `lowBudget`) see the Calendly widget on the right, prefilled with name and email. `Under $1,000` sees "You are on the list" and gets the emailed report. Then how it works, FAQ, and a closing line.
- `book.html`: the same calendar for a direct link. Reads `first_name`, `last_name`, `email`, `phone`, `business_name` and UTMs from the URL, embeds the calendar, and switches to a confirmation state on `?booked=1` or Calendly's booking event.
- `privacy.html`, `terms.html`: templates with bracketed placeholders for an attorney to complete.

## Tracking
- Meta Pixel loads only when `metaPixelId` is set. Events: `PageView`, `Lead` (form complete), `Schedule` (booking confirmed).
- UTM parameters and `fbclid` are captured on the landing page and sent with every lead and to the booking page.

## Pricing and offer (for copy reference)
- Free AI Visibility Audit on a 30 minute call; the prospect keeps the report.
- Plans: Get Found $997/mo, Get Recommended $1,997/mo (most chosen), Own the Answer $3,500+/mo. 90 day initial term, no setup fee.
- Recommended in 90 Days Guarantee: if AI is not recommending the client on the audit questions within 90 days, we keep working with no management fee until it does (Get Recommended and above, qualified clients).

## Backlog (good next tasks)
1. Add a real headshot of Xavier to `book.html` (replace the "XM" initials circle in `.av`).
2. Add a `/thank-you` page for low budget applicants and move them there instead of the inline message, so Meta can track it as a separate event.
3. Add an Open Graph share image at `assets/og.png` (1200x630) and point `og:image` to it.
4. Add JSON-LD `Organization` and `FAQPage` structured data to `index.html`.
5. Add industry landing pages (for example `/ai-search-for-ecommerce`, `/ai-search-for-saas`) that reuse the index layout with tailored demo questions and copy, linked from ads by audience.
6. Once real client results exist, add a results section with permission-approved, sourced case studies.
