import type { Property } from "@/types/property";
import { cn } from "@/lib/utils";

/**
 * CRMLS listing credit (Rule 19.2.5, IDX Standards of Practice, Feb 2026).
 *
 * Placement: render directly adjacent to the price, bed/bath, sq ft or main
 * photo (or under a truncated description that is itself adjacent to them).
 * Styling: pass the SAME text classes as the property description so the
 * credit is never smaller or lighter than it. Labels must say "Listing
 * Agent" / "Listing Office"; "Courtesy of" is not compliant.
 *
 * CRMLS requires this on every MLS listing display, for every status. By
 * Josh's call (2026-12-16) it appears only on the property detail page,
 * not under card thumbnails, which show "Represented the ..." instead.
 */
export function ListingCredit({
  property,
  className,
}: {
  property: Pick<Property, "listingCredit">;
  /** Use the description's font size and color classes */
  className?: string;
}) {
  const credit = property.listingCredit;
  if (!credit || (!credit.agentName && !credit.officeName)) return null;
  return (
    <p className={cn("leading-snug", className)}>
      {credit.agentName && <>Listing Agent: {credit.agentName}</>}
      {credit.agentName && credit.officeName && <>, </>}
      {credit.officeName && <>Listing Office: {credit.officeName}</>}
      {credit.contact && (
        <>
          <br />
          Listing contact: {credit.contact}
        </>
      )}
    </p>
  );
}
