import mongoose, { Model, Schema } from "mongoose";
import type { ClientStory, FestiveOffer, PortfolioItem } from "@/data/siteData";
import type { ConsultationLead } from "@/lib/store";

export interface SiteConfigDoc {
  key: string;
  festiveOffer?: FestiveOffer;
  seeded?: boolean;
}

const PortfolioItemSchema = new Schema<PortfolioItem>(
  {
    id: { type: String, required: true, unique: true, index: true },
    category: { type: String, required: true, index: true },
    categoryName: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, default: "" },
    features: { type: [String], default: [] },
    images: { type: [String], required: true },
    imageFileIds: { type: [String], default: [] },
    city: { type: String, required: true, index: true },
    area: { type: String, default: "" },
    year: { type: Number, required: true },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const ConsultationLeadSchema = new Schema<ConsultationLead>(
  {
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    phone: { type: String, required: true },
    city: { type: String, required: true },
    homeType: { type: String, required: true },
    category: { type: String },
    createdAt: { type: String, required: true },
  },
  { timestamps: false }
);

const FestiveOfferSchema = new Schema<FestiveOffer>(
  {
    isActive: { type: Boolean, required: true },
    badge: { type: String, required: true },
    title: { type: String, required: true },
    subtitle: { type: String, required: true },
    ctaLabel: { type: String, required: true },
    validUntil: { type: String, required: true },
  },
  { _id: false }
);

const SiteConfigSchema = new Schema<SiteConfigDoc>(
  {
    key: { type: String, required: true, unique: true },
    festiveOffer: { type: FestiveOfferSchema, required: false },
    seeded: { type: Boolean, required: false },
  },
  { timestamps: true }
);

const ClientStorySchema = new Schema<ClientStory>(
  {
    id: { type: String, required: true, unique: true, index: true },
    clientName: { type: String, required: true },
    homeType: { type: String, required: true },
    location: { type: String, required: true },
    avatar: { type: String, default: "/images/anup-logo-icon-only.png" },
    avatarFileId: { type: String },
    images: { type: [String], default: [] },
    imageFileIds: { type: [String], default: [] },
    quote: { type: String, required: true },
  },
  { timestamps: true }
);

export const PortfolioItemModel: Model<PortfolioItem> =
  mongoose.models.PortfolioItem ||
  mongoose.model<PortfolioItem>("PortfolioItem", PortfolioItemSchema);

export const ConsultationLeadModel: Model<ConsultationLead> =
  mongoose.models.ConsultationLead ||
  mongoose.model<ConsultationLead>("ConsultationLead", ConsultationLeadSchema);

export const SiteConfigModel: Model<SiteConfigDoc> =
  mongoose.models.SiteConfig ||
  mongoose.model<SiteConfigDoc>("SiteConfig", SiteConfigSchema);

export const ClientStoryModel: Model<ClientStory> =
  mongoose.models.ClientStory ||
  mongoose.model<ClientStory>("ClientStory", ClientStorySchema);
