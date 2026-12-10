// Vercel serverless function: POST /api/lead
// Receives the landing page application and forwards it to your CRM webhook
// (GoHighLevel inbound webhook, Zapier, Make, etc.). The webhook URL stays
// private in the LEAD_WEBHOOK_URL environment variable.

const ALLOWED_FIELDS = [
  "stage", "qualified", "page",
  "first_name", "last_name", "business_name", "website", "email", "phone",
  "industry", "market", "top_competitor", "monthly_revenue", "start_timing",
  "monthly_budget", "prior_agency",
  "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "fbclid"
];

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, error: "Method not allowed" });
  }

  const fetchSite = req.headers["sec-fetch-site"];
  if (fetchSite && fetchSite !== "same-origin" && fetchSite !== "none") {
    return res.status(403).json({ ok: false, error: "Cross-site request refused" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  body = body || {};

  // Keep only known fields and cap their length.
  const lead = {};
  for (const key of ALLOWED_FIELDS) {
    if (body[key] !== undefined && body[key] !== null && body[key] !== "") {
      lead[key] = String(body[key]).slice(0, 500);
    }
  }

  if (!lead.email && !lead.phone) {
    return res.status(400).json({ ok: false, error: "Email or phone is required" });
  }

  lead.received_at = new Date().toISOString();
  lead.source = "ravendigitalmarketing.com";

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (!webhook) {
    // No CRM connected yet: the lead shows up in Vercel's function logs.
    console.log("New lead (LEAD_WEBHOOK_URL not set):", JSON.stringify(lead));
    return res.status(200).json({ ok: true, forwarded: false });
  }

  try {
    const r = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead)
    });
    if (!r.ok) console.error("Webhook responded with", r.status);
    return res.status(200).json({ ok: true, forwarded: r.ok });
  } catch (err) {
    console.error("Webhook error:", err);
    return res.status(502).json({ ok: false, error: "Could not reach CRM webhook" });
  }
}
