import AboutClient from "@/components/AboutClient";
import { readStore } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const store = await readStore();
  return <AboutClient festiveOffer={store.festiveOffer} />;
}
