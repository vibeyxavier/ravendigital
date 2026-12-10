# Raven Digital Marketing website

Landing page and booking page for **ravendigitalmarketing.com**, an AI search visibility agency.
Plain HTML, CSS and JavaScript with one Vercel serverless function. No build step, no framework, no dependencies.

## What's in here

```
/
├── index.html        Landing page: hero, AI answer demo, problem stats, how AI decides, 2 step application, FAQ
├── book.html         Booking page (served at /book): personalized headline, calendar embed, agenda, FAQ, confirmation state
├── privacy.html      Privacy policy template (served at /privacy). Needs attorney review.
├── terms.html        Terms template (served at /terms). Needs attorney review.
├── config.js         Public site settings: brand, calendar link, Meta Pixel ID, routing
├── api/lead.js       Serverless function: receives form submissions, forwards them to your CRM webhook
├── assets/           raven-logo.png, favicon.png
├── vercel.json       Clean URLs (/book instead of /book.html), cache and security headers
├── robots.txt        Allows search engines and AI crawlers, hides /book and /api
├── sitemap.xml       For Google Search Console and Bing Webmaster Tools
├── llms.txt          Plain summary of the business for AI assistants
├── .env.example      The one secret this project needs (LEAD_WEBHOOK_URL)
└── CURSOR.md         Project brief for Cursor's AI agent
```

## How the funnel works

1. A visitor lands on `/` from an ad (UTM parameters and `fbclid` are captured).
2. They answer two questions (business type and monthly budget), then enter contact details. The form sends itself once everything is valid. There is no Continue button.
3. That send is a `stage: complete` lead with `qualified: yes/no`. The Meta Pixel fires a **Lead** event.
4. Applicants whose budget is `Under $1,000` see "You are on the list" and get the emailed report. Everyone else sees the calendar on the same page, with name and email filled in.
5. When a booking completes, the page shows a confirmation note and fires a Meta **Schedule** event. `/book` is the same calendar for anyone who opens that link directly.

## 1. Edit your settings

Open `config.js` and fill in:

| Setting | What to put |
|---|---|
| `calendarUrl` | Your GHL or Calendly booking link |
| `metaPixelId` | Your Meta Pixel ID |
| `brand` | Already set to Raven Digital Marketing |

The CRM webhook URL is **not** in this file because the file is public. It goes in Vercel as an environment variable (step 4).

## 2. Preview locally

```bash
# Quick static preview (the form will not submit because /api needs Vercel):
npx serve .

# Full preview including the /api/lead function:
npm i -g vercel
vercel dev
```

## 3. Put it on GitHub

```bash
git init
git add .
git commit -m "Raven Digital Marketing site"
git branch -M main

# With the GitHub CLI:
gh repo create raven-digital-marketing-site --private --source=. --push

# Or create an empty repo on github.com, then:
git remote add origin https://github.com/YOUR-USERNAME/raven-digital-marketing-site.git
git push -u origin main
```

## 4. Deploy on Vercel

1. Go to vercel.com, click **Add New > Project**, and import the GitHub repo.
2. Framework preset: **Other**. Leave Build Command and Output Directory empty.
3. Under **Environment Variables**, add `LEAD_WEBHOOK_URL` with your CRM webhook URL (see step 6).
4. Click **Deploy**. Every push to `main` redeploys automatically.

## 5. Connect the domain

1. In Vercel, open the project, go to **Settings > Domains**, and add `ravendigitalmarketing.com` and `www.ravendigitalmarketing.com`.
2. Vercel shows the exact DNS records to add. Copy them into your domain registrar's DNS settings.
3. Wait for Vercel to show both domains as valid. HTTPS is set up automatically.

## 6. Connect your CRM (GoHighLevel)

1. In GHL, create a **Workflow** with the trigger **Inbound Webhook** and copy its URL.
2. Put that URL in Vercel as `LEAD_WEBHOOK_URL`, then redeploy.
3. Submit a test application on the live site, then in the GHL trigger click **Fetch sample** and map the fields:
   `first_name, last_name, email, phone, business_name, website, industry, market, top_competitor, monthly_revenue, start_timing, monthly_budget, prior_agency, qualified, stage, utm_source, utm_medium, utm_campaign, utm_content, utm_term, fbclid`
4. Use `stage` to tell partial leads (step 1 only) from complete applications, and `qualified` to route follow up.

Until `LEAD_WEBHOOK_URL` is set, leads are written to the Vercel function logs (**Project > Logs**) so nothing is lost.

Zapier and Make work the same way: use a "Catch Hook" URL as `LEAD_WEBHOOK_URL`.

## 7. Booking confirmation tracking

- **Calendly:** works automatically. The booking page listens for Calendly's booking event.
- **GHL calendar:** in the calendar settings, set the confirmation to redirect to
  `https://ravendigitalmarketing.com/book?booked=1`
  That shows the confirmed screen and fires the Meta Schedule event.

## 8. Launch checklist

- [ ] `calendarUrl` and `metaPixelId` set in `config.js`
- [ ] `LEAD_WEBHOOK_URL` set in Vercel and a test lead arrived in the CRM
- [ ] Test lead with budget "Under $1,000" sees the thank you message
- [ ] Test lead with a higher budget unlocks the calendar on the landing page, with name and email filled in
- [ ] A test booking shows the confirmation screen
- [ ] Meta Events Manager shows PageView, Lead and Schedule
- [ ] Privacy and terms pages reviewed and completed (no brackets left)
- [ ] Domain shows as valid in Vercel, and `https://ravendigitalmarketing.com` loads
- [ ] Sitemap submitted in Google Search Console and Bing Webmaster Tools
