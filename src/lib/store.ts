import fs from "fs/promises";
import path from "path";
import {
  CLIENT_STORIES,
  ClientStory,
  FestiveOffer,
  PORTFOLIO_ITEMS,
  PortfolioItem,
} from "@/data/siteData";
import { connectToDatabase, isMongoConfigured } from "@/lib/mongodb";
import {
  ClientStoryModel,
  ConsultationLeadModel,
  PortfolioItemModel,
  SiteConfigModel,
} from "@/lib/models";

export interface ConsultationLead {
  id: string;
  name: string;
  phone: string;
  city: string;
  homeType: string;
  category?: string;
  createdAt: string;
}

export interface SiteStore {
  festiveOffer: FestiveOffer;
  portfolio: PortfolioItem[];
  consultations: ConsultationLead[];
  clientStories: ClientStory[];
}

const STORE_PATH = path.join(process.cwd(), "src", "data", "store.json");

const DEFAULT_STORE: SiteStore = {
  festiveOffer: {
    isActive: true,
    badge: "Festive Season Exclusive",
    title: "Up to 15% OFF on Modular Kitchens & Full Home Interiors",
    subtitle:
      "Limited-period festive offer with complimentary 3D design visualization and 10-year warranty.",
    ctaLabel: "Claim Festive Offer",
    validUntil: "Limited Period Offer",
  },
  portfolio: PORTFOLIO_ITEMS,
  consultations: [],
  clientStories: CLIENT_STORIES,
};

let seedPromise: Promise<void> | null = null;

async function readLocalStore(): Promise<SiteStore> {
  try {
    const raw = await fs.readFile(STORE_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<SiteStore>;
    return {
      festiveOffer: parsed.festiveOffer ?? DEFAULT_STORE.festiveOffer,
      portfolio: Array.isArray(parsed.portfolio)
        ? parsed.portfolio
        : PORTFOLIO_ITEMS,
      consultations: Array.isArray(parsed.consultations)
        ? parsed.consultations
        : [],
      clientStories: Array.isArray(parsed.clientStories)
        ? parsed.clientStories
        : CLIENT_STORIES,
    };
  } catch {
    return DEFAULT_STORE;
  }
}

async function writeLocalStore(nextStore: SiteStore): Promise<void> {
  await fs.writeFile(STORE_PATH, JSON.stringify(nextStore, null, 2), "utf8");
}

/**
 * Ensures MongoDB has initial festive offer, portfolio items, client stories,
 * and any existing local leads the first time it connects.
 */
async function ensureMongoSeeded(): Promise<void> {
  if (seedPromise) {
    return seedPromise;
  }

  seedPromise = (async () => {
    await connectToDatabase();

    const [alreadySeeded, storiesAlreadySeeded] = await Promise.all([
      SiteConfigModel.exists({ key: "initialSeed" }),
      SiteConfigModel.exists({ key: "clientStoriesSeed" }),
    ]);

    if (alreadySeeded && storiesAlreadySeeded) {
      return;
    }

    const local = await readLocalStore();

    if (!alreadySeeded) {
      const [portfolioCount, configExists, leadCount] = await Promise.all([
        PortfolioItemModel.estimatedDocumentCount(),
        SiteConfigModel.exists({ key: "festiveOffer" }),
        ConsultationLeadModel.estimatedDocumentCount(),
      ]);

      if (portfolioCount === 0 && local.portfolio.length > 0) {
        // Insert in reverse order so sorting by {_id: -1} preserves local order
        // while keeping newly added items at the top.
        await PortfolioItemModel.insertMany([...local.portfolio].reverse(), {
          ordered: false,
        });
      }

      if (!configExists) {
        await SiteConfigModel.create({
          key: "festiveOffer",
          festiveOffer: local.festiveOffer,
        });
      }

      if (leadCount === 0 && local.consultations.length > 0) {
        await ConsultationLeadModel.insertMany(
          [...local.consultations].reverse(),
          { ordered: false }
        );
      }

      await SiteConfigModel.findOneAndUpdate(
        { key: "initialSeed" },
        { $set: { seeded: true } },
        { upsert: true }
      );
    }

    if (!storiesAlreadySeeded) {
      const storyCount = await ClientStoryModel.estimatedDocumentCount();
      if (storyCount === 0 && local.clientStories.length > 0) {
        await ClientStoryModel.insertMany([...local.clientStories].reverse(), {
          ordered: false,
        });
      }
      await SiteConfigModel.findOneAndUpdate(
        { key: "clientStoriesSeed" },
        { $set: { seeded: true } },
        { upsert: true }
      );
    }
  })().catch((err) => {
    seedPromise = null;
    throw err;
  });

  return seedPromise;
}

function stripMongoFields<T extends Record<string, unknown>>(doc: T): T {
  const { _id: _omitId, __v: _omitV, ...rest } = doc;
  void _omitId;
  void _omitV;
  return rest as T;
}

export async function readStore(): Promise<SiteStore> {
  if (!isMongoConfigured()) {
    return readLocalStore();
  }

  await ensureMongoSeeded();

  const [configDoc, portfolioDocs, leadDocs, storyDocs] = await Promise.all([
    SiteConfigModel.findOne({ key: "festiveOffer" }).lean(),
    PortfolioItemModel.find().sort({ _id: -1 }).lean(),
    ConsultationLeadModel.find().sort({ _id: -1 }).lean(),
    ClientStoryModel.find().sort({ _id: -1 }).lean(),
  ]);

  return {
    festiveOffer: configDoc?.festiveOffer
      ? (stripMongoFields(
          configDoc.festiveOffer as unknown as Record<string, unknown>
        ) as unknown as FestiveOffer)
      : DEFAULT_STORE.festiveOffer,
    portfolio: portfolioDocs.map((d) =>
      stripMongoFields(d as unknown as Record<string, unknown>)
    ) as unknown as PortfolioItem[],
    consultations: leadDocs.map((d) =>
      stripMongoFields(d as unknown as Record<string, unknown>)
    ) as unknown as ConsultationLead[],
    clientStories: storyDocs.map((d) =>
      stripMongoFields(d as unknown as Record<string, unknown>)
    ) as unknown as ClientStory[],
  };
}

export async function writeStore(nextStore: SiteStore): Promise<void> {
  if (!isMongoConfigured()) {
    await writeLocalStore(nextStore);
    return;
  }

  await ensureMongoSeeded();
  await SiteConfigModel.findOneAndUpdate(
    { key: "festiveOffer" },
    { $set: { festiveOffer: nextStore.festiveOffer } },
    { upsert: true }
  );
}

export async function getPortfolioItems(filters?: {
  category?: string | null;
  city?: string | null;
}): Promise<PortfolioItem[]> {
  const category = filters?.category;
  const city = filters?.city;

  if (!isMongoConfigured()) {
    const store = await readLocalStore();
    let items = store.portfolio;
    if (category && category !== "all") {
      items = items.filter((item) => item.category === category);
    }
    if (city && city !== "all") {
      items = items.filter(
        (item) => item.city.toLowerCase() === city.toLowerCase()
      );
    }
    return items;
  }

  await ensureMongoSeeded();
  const query: Record<string, unknown> = {};
  if (category && category !== "all") {
    query.category = category;
  }
  if (city && city !== "all") {
    query.city = new RegExp(
      `^${city.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`,
      "i"
    );
  }

  const docs = await PortfolioItemModel.find(query).sort({ _id: -1 }).lean();
  return docs.map((d) =>
    stripMongoFields(d as unknown as Record<string, unknown>)
  ) as unknown as PortfolioItem[];
}

export async function getPortfolioItemById(
  id: string
): Promise<PortfolioItem | null> {
  if (!isMongoConfigured()) {
    const store = await readLocalStore();
    return store.portfolio.find((item) => item.id === id) ?? null;
  }

  await ensureMongoSeeded();
  const doc = await PortfolioItemModel.findOne({ id }).lean();
  return doc
    ? (stripMongoFields(
        doc as unknown as Record<string, unknown>
      ) as unknown as PortfolioItem)
    : null;
}

export async function addPortfolioItem(
  item: PortfolioItem
): Promise<PortfolioItem> {
  if (!isMongoConfigured()) {
    const store = await readLocalStore();
    store.portfolio = [item, ...store.portfolio];
    await writeLocalStore(store);
    return item;
  }

  await ensureMongoSeeded();
  const created = await PortfolioItemModel.create(item);
  return stripMongoFields(
    created.toObject() as unknown as Record<string, unknown>
  ) as unknown as PortfolioItem;
}

export async function updatePortfolioItem(
  id: string,
  updates: Partial<PortfolioItem>
): Promise<PortfolioItem | null> {
  if (!isMongoConfigured()) {
    const store = await readLocalStore();
    const idx = store.portfolio.findIndex((item) => item.id === id);
    if (idx === -1) return null;
    const updated: PortfolioItem = { ...store.portfolio[idx], ...updates, id };
    store.portfolio[idx] = updated;
    await writeLocalStore(store);
    return updated;
  }

  await ensureMongoSeeded();
  const updated = await PortfolioItemModel.findOneAndUpdate(
    { id },
    { $set: updates },
    { new: true }
  ).lean();

  return updated
    ? (stripMongoFields(
        updated as unknown as Record<string, unknown>
      ) as unknown as PortfolioItem)
    : null;
}

export async function deletePortfolioItem(
  id: string
): Promise<PortfolioItem | null> {
  if (!isMongoConfigured()) {
    const store = await readLocalStore();
    const target = store.portfolio.find((item) => item.id === id) ?? null;
    store.portfolio = store.portfolio.filter((item) => item.id !== id);
    await writeLocalStore(store);
    return target;
  }

  await ensureMongoSeeded();
  const deleted = await PortfolioItemModel.findOneAndDelete({ id }).lean();
  return deleted
    ? (stripMongoFields(
        deleted as unknown as Record<string, unknown>
      ) as unknown as PortfolioItem)
    : null;
}

export async function getClientStories(): Promise<ClientStory[]> {
  if (!isMongoConfigured()) {
    const store = await readLocalStore();
    return store.clientStories;
  }

  await ensureMongoSeeded();
  const docs = await ClientStoryModel.find().sort({ _id: -1 }).lean();
  return docs.map((d) =>
    stripMongoFields(d as unknown as Record<string, unknown>)
  ) as unknown as ClientStory[];
}

export async function getClientStoryById(
  id: string
): Promise<ClientStory | null> {
  if (!isMongoConfigured()) {
    const store = await readLocalStore();
    return store.clientStories.find((s) => s.id === id) ?? null;
  }

  await ensureMongoSeeded();
  const doc = await ClientStoryModel.findOne({ id }).lean();
  return doc
    ? (stripMongoFields(
        doc as unknown as Record<string, unknown>
      ) as unknown as ClientStory)
    : null;
}

export async function addClientStory(story: ClientStory): Promise<ClientStory> {
  if (!isMongoConfigured()) {
    const store = await readLocalStore();
    store.clientStories = [story, ...store.clientStories];
    await writeLocalStore(store);
    return story;
  }

  await ensureMongoSeeded();
  const created = await ClientStoryModel.create(story);
  return stripMongoFields(
    created.toObject() as unknown as Record<string, unknown>
  ) as unknown as ClientStory;
}

export async function updateClientStory(
  id: string,
  updates: Partial<ClientStory>
): Promise<ClientStory | null> {
  if (!isMongoConfigured()) {
    const store = await readLocalStore();
    const idx = store.clientStories.findIndex((s) => s.id === id);
    if (idx === -1) return null;
    const updated: ClientStory = { ...store.clientStories[idx], ...updates, id };
    store.clientStories[idx] = updated;
    await writeLocalStore(store);
    return updated;
  }

  await ensureMongoSeeded();
  const updated = await ClientStoryModel.findOneAndUpdate(
    { id },
    { $set: updates },
    { new: true }
  ).lean();

  return updated
    ? (stripMongoFields(
        updated as unknown as Record<string, unknown>
      ) as unknown as ClientStory)
    : null;
}

export async function deleteClientStory(
  id: string
): Promise<ClientStory | null> {
  if (!isMongoConfigured()) {
    const store = await readLocalStore();
    const target = store.clientStories.find((s) => s.id === id) ?? null;
    store.clientStories = store.clientStories.filter((s) => s.id !== id);
    await writeLocalStore(store);
    return target;
  }

  await ensureMongoSeeded();
  const deleted = await ClientStoryModel.findOneAndDelete({ id }).lean();
  return deleted
    ? (stripMongoFields(
        deleted as unknown as Record<string, unknown>
      ) as unknown as ClientStory)
    : null;
}

export async function getConsultationLeads(): Promise<ConsultationLead[]> {
  if (!isMongoConfigured()) {
    const store = await readLocalStore();
    return store.consultations;
  }

  await ensureMongoSeeded();
  const docs = await ConsultationLeadModel.find().sort({ _id: -1 }).lean();
  return docs.map((d) =>
    stripMongoFields(d as unknown as Record<string, unknown>)
  ) as unknown as ConsultationLead[];
}

export async function addConsultationLead(
  lead: ConsultationLead
): Promise<ConsultationLead> {
  if (!isMongoConfigured()) {
    const store = await readLocalStore();
    store.consultations = [lead, ...store.consultations];
    await writeLocalStore(store);
    return lead;
  }

  await ensureMongoSeeded();
  const created = await ConsultationLeadModel.create(lead);
  return stripMongoFields(
    created.toObject() as unknown as Record<string, unknown>
  ) as unknown as ConsultationLead;
}

export async function getFestiveOffer(): Promise<FestiveOffer> {
  if (!isMongoConfigured()) {
    const store = await readLocalStore();
    return store.festiveOffer;
  }

  await ensureMongoSeeded();
  const doc = await SiteConfigModel.findOne({ key: "festiveOffer" }).lean();
  return doc?.festiveOffer
    ? (stripMongoFields(
        doc.festiveOffer as unknown as Record<string, unknown>
      ) as unknown as FestiveOffer)
    : DEFAULT_STORE.festiveOffer;
}

export async function updateFestiveOffer(
  offer: FestiveOffer
): Promise<FestiveOffer> {
  if (!isMongoConfigured()) {
    const store = await readLocalStore();
    store.festiveOffer = offer;
    await writeLocalStore(store);
    return offer;
  }

  await ensureMongoSeeded();
  const updated = await SiteConfigModel.findOneAndUpdate(
    { key: "festiveOffer" },
    { $set: { festiveOffer: offer } },
    { upsert: true, new: true }
  ).lean();

  return updated?.festiveOffer
    ? (stripMongoFields(
        updated.festiveOffer as unknown as Record<string, unknown>
      ) as unknown as FestiveOffer)
    : offer;
}

export function isAdminAuthorized(request: Request): boolean {
  const expected = process.env.ADMIN_PASSCODE || "anup2026";
  const provided = request.headers.get("x-admin-passcode") || "";
  return provided.length > 0 && provided === expected;
}
