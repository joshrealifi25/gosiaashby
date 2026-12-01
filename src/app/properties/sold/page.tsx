import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SampleDataNotice } from "@/components/shared/SampleDataNotice";
import { getSoldProperties } from "@/lib/trestle";
import { SoldPageContent } from "./SoldPageContent";
import { AGENT } from "@/config/agent";
import { FeedDisclaimer } from "@/components/idx/FeedDisclaimer";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Sold Properties",
  description: `Explore homes ${AGENT.name} has helped clients sell and buy across ${AGENT.heroMarkets}.`,
};

export default async function SoldPropertiesPage() {
  const soldProperties = await getSoldProperties();
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <SampleDataNotice />
        <SoldPageContent properties={soldProperties} />
        <FeedDisclaimer />
      </main>
      <SiteFooter />
    </>
  );
}
