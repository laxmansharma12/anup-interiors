import HomeClient from "@/components/HomeClient";
import { readStore } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const store = await readStore();
  return (
    <HomeClient
      festiveOffer={store.festiveOffer}
      portfolio={store.portfolio}
      clientStories={store.clientStories}
    />
  );
}
