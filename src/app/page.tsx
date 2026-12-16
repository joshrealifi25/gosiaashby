import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SampleDataNotice } from "@/components/shared/SampleDataNotice";
import { HomeHero } from "@/components/home/HomeHero";
import { FeaturedListings } from "@/components/home/FeaturedListings";
import {
  ClosingCTA,
  IntroSection,
  NeighborhoodsTeaser,
  RecentSales,
  ServicesSection,
  WhySection,
} from "@/components/home/HomeSections";
import { FeedDisclaimer } from "@/components/idx/FeedDisclaimer";
import { getActiveListings, getSoldProperties } from "@/lib/trestle";

export const revalidate = 900;

export default async function Home() {
  const [listings, soldProperties] = await Promise.all([
    getActiveListings(),
    getSoldProperties(),
  ]);
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <SampleDataNotice />
        <HomeHero />
        <IntroSection />
        <ServicesSection />
        <FeaturedListings listings={listings} />
        <RecentSales properties={soldProperties} />
        <WhySection />
        <NeighborhoodsTeaser />
        <ClosingCTA />
        <FeedDisclaimer />
      </main>
      <SiteFooter />
    </>
  );
}
