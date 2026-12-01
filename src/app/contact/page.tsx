import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ContactPageContent } from "./ContactPageContent";
import { AGENT } from "@/config/agent";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with ${AGENT.name}. Whether you're buying, selling, or exploring your options, ${AGENT.firstName} is here to help you make your next move.`,
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <ContactPageContent />
      </main>
      <SiteFooter />
    </>
  );
}
