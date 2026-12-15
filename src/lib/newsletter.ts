import { sendAlert } from "@/lib/alert-email";

/**
 * Newsletter signups.
 *
 * TODO(confirm): PLACEHOLDER for the email marketing / CRM hookup. Gosia has
 * no CRM yet, so nothing here talks to a specific provider. Until one is
 * chosen, a signup is delivered in this order:
 *
 *   1. NEWSLETTER_WEBHOOK_URL — if set, the signup is POSTed there as JSON
 *      ({ email, firstName, source, subscribedAt }). Zapier, Make, and most
 *      CRMs (Follow Up Boss, Lofty, kvCORE) and email tools (Mailchimp,
 *      Flodesk, ActiveCampaign) can accept a webhook, so this works for any
 *      of them without a code change.
 *   2. Otherwise the signup is emailed to the lead inbox through Resend
 *      (LEAD_TO_EMAILS / ALERT_TO_EMAILS), so no subscriber is lost.
 *
 * When a provider is picked, replace `deliver` with a direct API call to it.
 */

export interface NewsletterSignup {
  email: string;
  firstName?: string;
  source?: string;
}

export async function subscribe(
  signup: NewsletterSignup,
): Promise<{ ok: boolean; detail: string }> {
  const payload = { ...signup, subscribedAt: new Date().toISOString() };

  const webhook = process.env.NEWSLETTER_WEBHOOK_URL;
  if (webhook) {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    return res.ok
      ? { ok: true, detail: "webhook" }
      : { ok: false, detail: `webhook HTTP ${res.status}` };
  }

  const recipients = (
    process.env.LEAD_TO_EMAILS ??
    process.env.ALERT_TO_EMAILS ??
    ""
  )
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const outcome = await sendAlert(
    {
      subject: `New newsletter signup: ${signup.email}`,
      html: `<p>New newsletter signup from the website.</p>
<p><strong>Email:</strong> ${esc(signup.email)}<br/>
<strong>First name:</strong> ${esc(signup.firstName || "(not given)")}<br/>
<strong>Signed up on:</strong> ${esc(signup.source || "(unknown page)")}</p>
<p>No email marketing tool is connected yet, so please add this person to your list by hand.</p>`,
    },
    recipients.length > 0 ? recipients : undefined,
  );
  return { ok: outcome.sent, detail: outcome.detail };
}

const esc = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
