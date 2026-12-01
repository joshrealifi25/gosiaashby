import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SampleDataNotice } from "@/components/shared/SampleDataNotice";
import { HomeHero } from "@/components/home/HomeHero";
import { BeliefSection } from "@/components/home/BeliefSection";
import { AudiencePathways } from "@/components/home/AudiencePathways";
import { SoldMapSection } from "@/components/home/SoldMapSection";
import { FeaturedListings } from "@/components/home/FeaturedListings";
import { DifferenceSection } from "@/components/home/DifferenceSection";
import { FinalCTA } from "@/components/home/FinalCTA";
import { MarqueeSection } from "@/components/home/MarqueeSection";
import { FeedDisclaimer } from "@/components/idx/FeedDisclaimer";
import {
  getActiveListings,
  getAgentStats,
  getSoldProperties,
  isSampleData,
} from "@/lib/trestle";

export const revalidate = 900;

export default async function Home() {
  const [listings, soldProperties, stats] = await Promise.all([
    getActiveListings(),
    getSoldProperties(),
    getAgentStats(),
  ]);
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <SampleDataNotice />
        <HomeHero />
        <BeliefSection stats={isSampleData ? [] : stats} />
        <MarqueeSection />
        <AudiencePathways />
        <FeaturedListings listings={listings} />
        <SoldMapSection properties={soldProperties} />
        <DifferenceSection />
        <FinalCTA />
        <FeedDisclaimer />
      </main>
      <SiteFooter />
    </>
  );
}
