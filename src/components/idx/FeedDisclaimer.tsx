import { IdxDisclaimer } from "@/components/idx/IdxDisclaimer";
import { AGENT } from "@/config/agent";
import { isSampleData } from "@/lib/trestle";

/**
 * Page-level CRMLS disclaimer band. Server component, so the "as of" stamp
 * is the render (ISR) time. Render it on every page that shows feed data.
 */
export function FeedDisclaimer() {
  if (isSampleData) return null;
  return (
    <section className="bg-rf-page border-t border-rf-border px-6 md:px-12 py-8">
      <IdxDisclaimer
        asOf={new Date()}
        brokerage={`${AGENT.brokerage.legalName}, DRE #${AGENT.brokerage.dre}`}
        className="max-w-5xl mx-auto text-rf-muted"
      />
    </section>
  );
}
