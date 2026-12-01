import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SampleDataNotice } from "@/components/shared/SampleDataNotice";
import { getActiveListings } from "@/lib/trestle";
import { ListingsPageContent } from "./ListingsPageContent";
import { AGENT } from "@/config/agent";
import { FeedDisclaimer } from "@/components/idx/FeedDisclaimer";

export const revalidate = 900;

export const metadata: Metadata = {
  title: "Featured Listings",
  description: `Browse ${AGENT.name}'s current listings across ${AGENT.heroMarkets}.`,
};

export default async function ListingsPage() {
  const listings = await getActiveListings();
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <SampleDataNotice />
        <ListingsPageContent listings={listings} />
        <FeedDisclaimer />
      </main>
      <SiteFooter />
    </>
  );
}
