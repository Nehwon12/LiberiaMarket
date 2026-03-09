import type { Metadata } from "next";
import { ListingDetailPage } from "@/components/pages/ListingDetailPage";
import { MOCK_LISTINGS } from "@/lib/data";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const listing = MOCK_LISTINGS.find((l) => l.id === id);
  return {
    title: listing?.title ?? "Listing",
    description: `Buy "${listing?.title}" on LiberiaMarket — ${listing?.county}, Liberia.`,
  };
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  return <ListingDetailPage id={id} />;
}
