import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageSection } from "@/components/layout/PageSection";
import { CTASection } from "@/components/shared/MaterialTextureSection";
import { AGENT } from "@/config/agent";
import { formatPostDate, getMarketUpdate, marketUpdates } from "@/data/market-updates";

export function generateStaticParams() {
  return marketUpdates.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getMarketUpdate(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/market-updates/${post.slug}` },
    robots: post.status === "draft" ? { index: false } : undefined,
  };
}

export default async function MarketUpdatePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getMarketUpdate(slug);
  if (!post) notFound();

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <PageSection className="bg-rf-page" width="sm" hero>
          <Link
            href="/market-updates"
            className="inline-flex items-center gap-2 rf-eyebrow text-rf-muted hover:text-rf-accent mb-10"
          >
            <span className="w-6 h-px bg-current" /> Market updates
          </Link>
          <p className="rf-eyebrow text-rf-accent mb-6">
            {formatPostDate(post.date)} &middot; {AGENT.name}
            {post.status === "draft" && " · Draft"}
          </p>
          <h1 className="rf-display-sm text-rf-heading mb-8">{post.title}</h1>
          <p className="rf-body-serif text-rf-text">{post.excerpt}</p>
        </PageSection>

        <PageSection className="bg-rf-page pt-0 md:pt-0" width="sm">
          <article className="border-t border-rf-border pt-10">
            {post.body.map((block, i) =>
              block.type === "h2" ? (
                <h2 key={i} className="rf-h3 text-rf-heading mt-10 mb-4">
                  {block.text}
                </h2>
              ) : block.type === "ul" ? (
                <ul key={i} className="list-disc pl-6 mb-6 rf-body">
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p key={i} className="rf-body mb-6">
                  {block.text}
                </p>
              ),
            )}
          </article>
        </PageSection>

        <CTASection
          eyebrow="Questions about your market?"
          heading="Let's talk it through."
          body={`${AGENT.name} is happy to walk through recent sales and what they mean for you.`}
          primaryCta={`Contact ${AGENT.name}`}
          primaryHref="/contact"
          secondaryCta="Neighborhood guides"
          secondaryHref="/neighborhoods"
        />
      </main>
      <SiteFooter />
    </>
  );
}
