import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageSection } from "@/components/layout/PageSection";
import { AGENT } from "@/config/agent";
import { MortgageCalculator } from "./MortgageCalculator";

export const metadata: Metadata = {
  title: "Mortgage Calculator",
  description: `Estimate your monthly payment on a ${AGENT.region} home, including property tax, insurance and HOA dues.`,
};

export default function MortgageCalculatorPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <PageSection className="bg-rf-page" width="full" hero>
          <p className="rf-eyebrow text-rf-accent mb-6">Buyer Resources</p>
          <h1 className="rf-display text-rf-heading max-w-3xl mb-8">
            Mortgage calculator.
          </h1>
          <p className="rf-body max-w-2xl mb-16">
            A quick estimate of what a home could cost each month. Adjust any
            number to match your situation.
          </p>
          <MortgageCalculator />
          <p className="rf-body-sm text-rf-muted max-w-3xl mt-12">
            Estimates only, not a loan offer. Actual rates, taxes, insurance and
            fees vary. Talk with a licensed lender for pre-approval, and{" "}
            <Link href="/contact?interest=buying" className="text-rf-accent underline underline-offset-4">
              ask {AGENT.name}
            </Link>{" "}
            for lender introductions.
          </p>
        </PageSection>
      </main>
      <SiteFooter />
    </>
  );
}
