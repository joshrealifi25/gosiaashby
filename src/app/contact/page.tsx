import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ContactPageContent } from "./ContactPageContent";
import { BookingSection } from "@/components/shared/BookingSection";
import { AGENT } from "@/config/agent";

export const metadata: Metadata = {
  title: `Contact ${AGENT.name}`,
  description: `Get in touch with ${AGENT.name}. Whether you're buying, selling, or exploring your options, ${AGENT.firstName} is here to help you make your next move.`,
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ interest?: string }>;
}) {
  const { interest } = await searchParams;
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <ContactPageContent defaultInterest={interest ?? ""} />
        <BookingSection />
      </main>
      <SiteFooter />
    </>
  );
}
