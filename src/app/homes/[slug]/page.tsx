import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FeedDisclaimer } from "@/components/idx/FeedDisclaimer";
import { ListingDetailContent } from "@/app/listings/[slug]/ListingDetailContent";
import { getSearchHome } from "@/lib/trestle";

/** A home found through search: any brokerage's active listing. */
export const revalidate = 900;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const home = await getSearchHome(slug);
  if (!home) return {};
  const title = `${home.address}, ${home.city}`;
  const description = `${home.beds} bed, ${home.baths} bath, ${home.sqft.toLocaleString()} sqft home for sale at ${home.address}, ${home.city}, ${home.state} ${home.zip}. ${home.priceFormatted}.`;
  return {
    title,
    description,
    alternates: { canonical: `/homes/${slug}` },
    openGraph: { title, description, images: [{ url: home.image }] },
  };
}

export default async function SearchHomePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const home = await getSearchHome(slug);
  if (!home) notFound();
  return <ListingDetailContent property={home} related={[]} disclaimer={<FeedDisclaimer />}
      back={{ href: "/search", label: "Back to Search" }}
    />;
}
