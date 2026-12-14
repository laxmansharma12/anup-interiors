import LocationsPageClient from "@/components/LocationsPageClient";
import { readStore } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function LocationsPage({
  searchParams,
}: {
  searchParams: Promise<{ city?: string }>;
}) {
  const { city } = await searchParams;
  const store = await readStore();
  return (
    <LocationsPageClient
      festiveOffer={store.festiveOffer}
      portfolio={store.portfolio}
      initialCity={city || "all"}
    />
  );
}
