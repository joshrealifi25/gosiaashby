import { PageSection } from "@/components/layout/PageSection";
import { SITE } from "@/lib/constants";
import { AGENT } from "@/config/agent";

/**
 * "Book a consultation" spot. Embeds Calendly inline when `AGENT.calendly`
 * is set; otherwise renders a placeholder that sends visitors to call or
 * text, so the page never shows a broken calendar.
 */
export function BookingSection() {
  const embedUrl = SITE.calendly ? calendlyEmbedUrl(SITE.calendly) : "";

  return (
    <PageSection className="bg-rf-page scroll-mt-28" width="full">
      <div id="book" className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
        <div className="lg:col-span-2">
          <p className="rf-eyebrow text-rf-accent mb-6">Book a consultation</p>
          <h2 className="rf-h2 text-rf-heading mb-6">
            Pick a time that works for you.
          </h2>
          <p className="rf-body max-w-md">
            A relaxed 20-minute call to talk through your plans, your timing and
            the questions on your mind. No obligation, in English or Polish.
          </p>
          <p className="rf-body-sm text-rf-muted mt-8">
            Prefer to talk now? Call or text {AGENT.firstName} at{" "}
            <a href={SITE.phoneHref} className="text-rf-accent hover:underline">
              {SITE.phoneFormatted}
            </a>
            .
          </p>
        </div>

        <div className="lg:col-span-3">
          {embedUrl ? (
            <iframe
              src={embedUrl}
              title={`Book a consultation with ${AGENT.name}`}
              loading="lazy"
              className="w-full h-[700px] border border-rf-border bg-white"
            />
          ) : (
            <div className="flex h-full min-h-[320px] flex-col items-start justify-center gap-6 border border-dashed border-rf-border bg-rf-surface p-8 md:p-12">
              <p className="rf-eyebrow text-rf-ochre">Online scheduling coming soon</p>
              <p className="rf-body max-w-md">
                {AGENT.firstName}&apos;s booking calendar will appear here.
                Until then, send a note through the form above or call or text
                to set up a time.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href={SITE.phoneHref} className="rf-btn-solid">
                  Call {SITE.phoneFormatted}
                </a>
                <a href={`sms:${SITE.phoneHref.replace("tel:", "")}`} className="rf-btn-ghost">
                  Send a text
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </PageSection>
  );
}

/** Calendly's inline-embed URL: hides the cookie banner and page details chrome. */
function calendlyEmbedUrl(url: string): string {
  try {
    const u = new URL(url);
    u.searchParams.set("hide_gdpr_banner", "1");
    u.searchParams.set("embed_type", "Inline");
    return u.toString();
  } catch {
    return "";
  }
}
