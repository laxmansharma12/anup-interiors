import { notFound } from "next/navigation";
import PortfolioPageClient from "@/components/PortfolioPageClient";
import { PORTFOLIO_CATEGORIES } from "@/data/siteData";
import { readStore } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function CategoryPortfolioPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const exists = PORTFOLIO_CATEGORIES.some((c) => c.slug === category);
  if (!exists) {
    notFound();
  }

  const store = await readStore();
  return (
    <PortfolioPageClient
      festiveOffer={store.festiveOffer}
      portfolio={store.portfolio}
      activeCategory={category}
    />
  );
}
