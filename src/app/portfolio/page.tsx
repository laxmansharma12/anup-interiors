import PortfolioPageClient from "@/components/PortfolioPageClient";
import { readStore } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function PortfolioIndexPage() {
  const store = await readStore();
  return (
    <PortfolioPageClient
      festiveOffer={store.festiveOffer}
      portfolio={store.portfolio}
      activeCategory="all"
    />
  );
}
