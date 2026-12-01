import { cn } from "@/lib/utils";

/**
 * MLS source disclaimer for any page that shows feed data (listings, sold,
 * detail, home page featured listings, neighborhood market stats).
 *
 * GUESS, pending confirmation: the wording follows the common CRMLS IDX
 * disclaimer, but CRMLS's 2026 IDX Standards of Practice don't publish
 * exact text. Confirm the required wording against Gosia's CRMLS IDX
 * license agreement (or licensing@recore.net) before launch.
 *
 * Pass `asOf` as the render time. Pages revalidate every 15-60 minutes, so
 * under ISR that is the time the data was last pulled from Trestle.
 */
export function IdxDisclaimer({
  asOf,
  brokerage,
  className,
}: {
  asOf: Date;
  /** Advertising brokerage name and DRE number, e.g. "Acme Realty, DRE #0123" */
  brokerage: string;
  className?: string;
}) {
  const stamp = asOf.toLocaleString("en-US", {
    timeZone: "America/Los_Angeles",
    dateStyle: "medium",
    timeStyle: "short",
  });
  return (
    <p className={cn("text-xs leading-relaxed text-muted-foreground", className)}>
      Based on information from California Regional Multiple Listing Service,
      Inc. as of {stamp} Pacific. This information is for your personal,
      non-commercial use and may not be used for any purpose other than to
      identify prospective properties you may be interested in purchasing.
      Display of MLS data is usually deemed reliable but is NOT guaranteed
      accurate by the MLS. Buyers are responsible for verifying the accuracy
      of all information and should investigate the data themselves or retain
      appropriate professionals. Information from sources other than the
      Listing Agent may have been included in the MLS data. Unless otherwise
      specified in writing, Broker/Agent has not and will not verify any
      information obtained from other sources. The Broker/Agent providing the
      information contained herein may or may not have been the Listing and/or
      Selling Agent. Listings displayed by {brokerage}.
    </p>
  );
}
