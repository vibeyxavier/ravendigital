/*
  Site settings for ravendigitalmarketing.com
  Edit these values, commit, and Vercel redeploys automatically.
  Do NOT put secrets here. This file is public. The CRM webhook URL lives in
  the Vercel environment variable LEAD_WEBHOOK_URL instead (see README.md).
*/
window.SITE_CONFIG = {
  brand: "Raven Digital Marketing",   // shown in the header, footer and booking page

  leadEndpoint: "/api/lead",          // form submissions go here; the Vercel function forwards them to your CRM
  bookPageUrl: "/book",               // qualified applicants go here with their details filled in; set to "" to show the calendar inline instead

  calendarUrl: "",                    // your GHL or Calendly booking link, for example "https://api.leadconnectorhq.com/widget/booking/XXXX"
  metaPixelId: "",                    // your Meta Pixel ID, for example "123456789012345"

  lowBudget: "Under $1,000"           // applicants who choose this budget get the emailed report instead of the calendar
};
