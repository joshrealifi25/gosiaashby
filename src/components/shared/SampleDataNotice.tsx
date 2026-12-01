import { isSampleData } from "@/lib/trestle";

/**
 * Shown while the MLS feed isn't connected, so nobody mistakes the bundled
 * sample homes for the agent's own listings or sales. Renders nothing once
 * Trestle credentials and the agent's DRE / MLS id are configured.
 */
export function SampleDataNotice() {
  if (!isSampleData) return null;
  return (
    <div className="fixed bottom-0 inset-x-0 z-50 bg-rf-accent text-rf-text-dark text-center text-[11px] tracking-wide uppercase px-4 py-2">
      Preview only: sample homes shown. Live MLS listings appear once the
      Trestle feed is connected.
    </div>
  );
}
