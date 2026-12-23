import AdminClient from "@/components/AdminClient";
import { readStore } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const store = await readStore();
  return (
    <AdminClient
      initialOffer={store.festiveOffer}
      initialPortfolio={store.portfolio}
      initialStories={store.clientStories}
    />
  );
}
