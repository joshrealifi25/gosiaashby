"use client";

import { useState } from "react";

interface ReviewSite {
  site: string;
  url: string;
}

/**
 * One row per review site: open it, or copy the link to paste into a text
 * or email to a client (Gosia asked for copy-and-paste links on one page).
 */
export function ReviewLinks({ sites }: { sites: readonly ReviewSite[] }) {
  const [copied, setCopied] = useState<string | null>(null);

  async function copy(site: ReviewSite) {
    try {
      await navigator.clipboard.writeText(site.url);
      setCopied(site.site);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      setCopied(null);
    }
  }

  return (
    <ul className="border-t border-rf-border">
      {sites
        .filter((s) => s.url)
        .map((s) => (
          <li
            key={s.site}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6 border-b border-rf-border"
          >
            <div>
              <p className="font-serif text-3xl text-rf-heading">{s.site}</p>
              <p className="rf-body-sm text-rf-muted break-all mt-1">{s.url}</p>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0">
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="rf-btn-solid"
              >
                Leave a review
              </a>
              <button
                type="button"
                onClick={() => copy(s)}
                className="rf-btn-ghost text-rf-heading"
                aria-live="polite"
              >
                {copied === s.site ? "Copied" : "Copy link"}
              </button>
            </div>
          </li>
        ))}
    </ul>
  );
}
