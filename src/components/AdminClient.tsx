"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Cloud,
  ImagePlus,
  Lock,
  MapPin,
  MessageCircle,
  Pencil,
  Phone,
  PhoneCall,
  Quote,
  Sparkles,
  Trash2,
  UploadCloud,
  X,
} from "lucide-react";
import {
  ClientStory,
  FestiveOffer,
  PORTFOLIO_CATEGORIES,
  PortfolioItem,
} from "@/data/siteData";
import {
  checkImageKitAvailable,
  resolveOrderedMediaForSubmit,
  revokeDraftList,
  uploadFileToImageKit,
  urlsToDraftItems,
  type DraftImageItem,
} from "@/lib/adminUpload";
import { compressImageBeforeUpload } from "@/lib/imageOptimizer";
import { getOptimizedImageUrl } from "@/lib/imageUrl";
import type { ConsultationLead } from "@/lib/store";
import SiteShell from "./SiteShell";
import SortableImageList from "./SortableImageList";

interface AdminClientProps {
  initialOffer: FestiveOffer;
  initialPortfolio: PortfolioItem[];
  initialStories: ClientStory[];
}

export default function AdminClient({
  initialOffer,
  initialPortfolio,
  initialStories,
}: AdminClientProps) {
  const [passcode, setPasscode] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [authError, setAuthError] = useState("");

  const [offer, setOffer] = useState<FestiveOffer>(initialOffer);
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>(initialPortfolio);
  const [stories, setStories] = useState<ClientStory[]>(initialStories);
  const [leads, setLeads] = useState<ConsultationLead[]>([]);

  // Portfolio Add / Edit state
  const portfolioFormRef = useRef<HTMLFormElement>(null);
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(PORTFOLIO_CATEGORIES[0].slug);
  const [city, setCity] = useState("Bengaluru");
  const [area, setArea] = useState("");
  const [description, setDescription] = useState("");
  const [features, setFeatures] = useState("");
  const [draftImages, setDraftImages] = useState<DraftImageItem[]>([]);

  // Happy Homeowners Add / Edit state
  const storyFormRef = useRef<HTMLFormElement>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const [editingStoryId, setEditingStoryId] = useState<string | null>(null);
  const [clientName, setClientName] = useState("");
  const [homeType, setHomeType] = useState("2 BHK Home");
  const [storyLocation, setStoryLocation] = useState("Bengaluru");
  const [quote, setQuote] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [avatarFileId, setAvatarFileId] = useState<string | undefined>();
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string>("");
  const [storyImages, setStoryImages] = useState<DraftImageItem[]>([]);

  const [imagekitReady, setImagekitReady] = useState<boolean | null>(null);
  const [whatsappAlertsReady, setWhatsappAlertsReady] = useState<boolean | null>(
    null
  );
  const [statusMsg, setStatusMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const fetchLeads = async (code: string) => {
    const res = await fetch("/api/consultations", {
      headers: { "x-admin-passcode": code },
    });
    if (res.ok) {
      const data = await res.json();
      setLeads(data.consultations || []);
    }
  };

  const fetchIntegrationStatus = async (code: string) => {
    try {
      const [ikRes, healthRes] = await Promise.all([
        fetch("/api/imagekit/auth", {
          headers: { "x-admin-passcode": code },
        }),
        fetch("/api/health"),
      ]);
      if (ikRes.ok) {
        const data = await ikRes.json();
        setImagekitReady(Boolean(data.configured));
      }
      if (healthRes.ok) {
        const health = await healthRes.json();
        setWhatsappAlertsReady(health.whatsappAlerts === "configured");
      }
    } catch {
      setImagekitReady(false);
    }
  };

  useEffect(() => {
    const saved = sessionStorage.getItem("anup_admin_code");
    if (saved) {
      fetch("/api/admin/verify", {
        method: "POST",
        headers: { "x-admin-passcode": saved },
      })
        .then((r) => {
          if (r.ok) {
            setPasscode(saved);
            setUnlocked(true);
            fetchLeads(saved);
            fetchIntegrationStatus(saved);
          }
        })
        .catch(() => {});
    }
  }, []);

  const resetPortfolioForm = () => {
    revokeDraftList(draftImages);
    setEditingItemId(null);
    setTitle("");
    setCategory(PORTFOLIO_CATEGORIES[0].slug);
    setCity("Bengaluru");
    setArea("");
    setDescription("");
    setFeatures("");
    setDraftImages([]);
  };

  const startEditPortfolioItem = (item: PortfolioItem) => {
    revokeDraftList(draftImages);
    setEditingItemId(item.id);
    setTitle(item.title);
    setCategory(item.category);
    setCity(item.city);
    setArea(item.area || "");
    setDescription(item.description || "");
    setFeatures((item.features || []).join("\n"));
    setDraftImages(urlsToDraftItems(item.images, item.imageFileIds || []));
    setStatusMsg(`Editing "${item.title}"`);
    portfolioFormRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const resetStoryForm = () => {
    revokeDraftList(storyImages);
    if (avatarPreview.startsWith("blob:")) {
      URL.revokeObjectURL(avatarPreview);
    }
    setEditingStoryId(null);
    setClientName("");
    setHomeType("2 BHK Home");
    setStoryLocation("Bengaluru");
    setQuote("");
    setAvatarUrl("");
    setAvatarFileId(undefined);
    setAvatarFile(null);
    setAvatarPreview("");
    if (avatarInputRef.current) {
      avatarInputRef.current.value = "";
    }
    setStoryImages([]);
  };

  const startEditStory = (story: ClientStory) => {
    revokeDraftList(storyImages);
    if (avatarPreview.startsWith("blob:")) {
      URL.revokeObjectURL(avatarPreview);
    }
    setEditingStoryId(story.id);
    setClientName(story.clientName);
    setHomeType(story.homeType);
    setStoryLocation(story.location);
    setQuote(story.quote);
    setAvatarUrl(story.avatar || "");
    setAvatarFileId(story.avatarFileId);
    setAvatarFile(null);
    setAvatarPreview(story.avatar || "");
    setStoryImages(urlsToDraftItems(story.images, story.imageFileIds || []));
    setStatusMsg(`Editing review by "${story.clientName}"`);
    storyFormRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    const res = await fetch("/api/admin/verify", {
      method: "POST",
      headers: { "x-admin-passcode": passcode },
    });
    if (res.ok) {
      sessionStorage.setItem("anup_admin_code", passcode);
      setUnlocked(true);
      fetchLeads(passcode);
      fetchIntegrationStatus(passcode);
    } else {
      setAuthError("Incorrect studio passcode.");
    }
  };

  const handleSaveOffer = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setStatusMsg("");
    try {
      const res = await fetch("/api/offers", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "x-admin-passcode": passcode,
        },
        body: JSON.stringify(offer),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update offer");
      setOffer(data.offer);
      setStatusMsg("Festive offer banner updated.");
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : "Error updating offer");
    } finally {
      setBusy(false);
    }
  };

  const handlePushWork = async (e: React.FormEvent) => {
    e.preventDefault();
    if (draftImages.length === 0) {
      setStatusMsg("Please add at least one project photo.");
      return;
    }

    setBusy(true);
    setStatusMsg("");
    try {
      const resolved = await resolveOrderedMediaForSubmit(
        draftImages,
        passcode,
        setStatusMsg
      );

      const isEditing = Boolean(editingItemId);
      const method = isEditing ? "PUT" : "POST";
      let res: Response;

      if (resolved.mode === "json") {
        res = await fetch("/api/portfolio", {
          method,
          headers: {
            "Content-Type": "application/json",
            "x-admin-passcode": passcode,
          },
          body: JSON.stringify({
            ...(isEditing ? { id: editingItemId } : {}),
            title,
            category,
            city,
            area,
            description,
            features: features
              .split("\n")
              .map((f) => f.trim())
              .filter(Boolean),
            images: resolved.images,
            imageFileIds: resolved.imageFileIds,
          }),
        });
      } else {
        const formData = new FormData();
        if (isEditing && editingItemId) {
          formData.append("id", editingItemId);
        }
        formData.append("title", title);
        formData.append("category", category);
        formData.append("city", city);
        formData.append("area", area);
        formData.append("description", description);
        formData.append("features", features);
        formData.append("manifest", JSON.stringify(resolved.manifest));
        resolved.files.forEach((f) => formData.append("files", f));

        res = await fetch("/api/portfolio", {
          method,
          headers: { "x-admin-passcode": passcode },
          body: formData,
        });
      }

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save failed");

      if (isEditing) {
        setPortfolio((prev) =>
          prev.map((item) => (item.id === data.item.id ? data.item : item))
        );
        setStatusMsg(`Updated "${data.item.title}"!`);
      } else {
        setPortfolio((prev) => [data.item, ...prev]);
        setStatusMsg(`Published "${data.item.title}" to portfolio!`);
      }
      resetPortfolioForm();
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : "Upload error");
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteItem = async (id: string) => {
    const res = await fetch(`/api/portfolio?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: { "x-admin-passcode": passcode },
    });
    if (res.ok) {
      setPortfolio((prev) => prev.filter((item) => item.id !== id));
      if (editingItemId === id) {
        resetPortfolioForm();
      }
      setStatusMsg("Portfolio item removed.");
    }
  };

  const handleSaveStory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (storyImages.length === 0) {
      setStatusMsg("Please add at least one home photo for the review.");
      return;
    }

    setBusy(true);
    setStatusMsg("");
    try {
      const resolved = await resolveOrderedMediaForSubmit(
        storyImages,
        passcode,
        setStatusMsg
      );

      let finalAvatarUrl = avatarUrl.trim();
      let finalAvatarFileId = avatarFileId;
      let fallbackAvatarFile: File | null = null;

      if (avatarFile) {
        setStatusMsg("Optimizing client avatar...");
        const compressedAvatar = await compressImageBeforeUpload(avatarFile, {
          maxDimension: 600,
          quality: 0.88,
        });
        const ikAvailable = await checkImageKitAvailable(passcode);
        if (ikAvailable) {
          setStatusMsg("Uploading client avatar to ImageKit CDN...");
          const uploaded = await uploadFileToImageKit(
            compressedAvatar,
            passcode
          );
          finalAvatarUrl = uploaded.url;
          finalAvatarFileId = uploaded.fileId;
        } else {
          fallbackAvatarFile = compressedAvatar;
        }
      }

      const isEditing = Boolean(editingStoryId);
      const method = isEditing ? "PUT" : "POST";
      let res: Response;

      if (resolved.mode === "json" && !fallbackAvatarFile) {
        res = await fetch("/api/stories", {
          method,
          headers: {
            "Content-Type": "application/json",
            "x-admin-passcode": passcode,
          },
          body: JSON.stringify({
            ...(isEditing ? { id: editingStoryId } : {}),
            clientName,
            homeType,
            location: storyLocation,
            quote,
            avatar: finalAvatarUrl,
            avatarFileId: finalAvatarFileId,
            images: resolved.images,
            imageFileIds: resolved.imageFileIds,
          }),
        });
      } else {
        const formData = new FormData();
        if (isEditing && editingStoryId) {
          formData.append("id", editingStoryId);
        }
        formData.append("clientName", clientName);
        formData.append("homeType", homeType);
        formData.append("location", storyLocation);
        formData.append("quote", quote);
        formData.append("avatarUrl", finalAvatarUrl);
        if (finalAvatarFileId) {
          formData.append("avatarFileId", finalAvatarFileId);
        }
        if (fallbackAvatarFile) {
          formData.append("avatarFile", fallbackAvatarFile);
        }

        if (resolved.mode === "json") {
          const urlManifest = resolved.images.map((url, i) => ({
            type: "url" as const,
            url,
            ...(resolved.imageFileIds[i]
              ? { fileId: resolved.imageFileIds[i] }
              : {}),
          }));
          formData.append("manifest", JSON.stringify(urlManifest));
        } else {
          formData.append("manifest", JSON.stringify(resolved.manifest));
          resolved.files.forEach((f) => formData.append("files", f));
        }

        res = await fetch("/api/stories", {
          method,
          headers: { "x-admin-passcode": passcode },
          body: formData,
        });
      }

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save review");

      if (isEditing) {
        setStories((prev) =>
          prev.map((s) => (s.id === data.story.id ? data.story : s))
        );
        setStatusMsg(`Updated review by "${data.story.clientName}"!`);
      } else {
        setStories((prev) => [data.story, ...prev]);
        setStatusMsg(`Added review by "${data.story.clientName}"!`);
      }
      resetStoryForm();
    } catch (err) {
      setStatusMsg(err instanceof Error ? err.message : "Error saving review");
    } finally {
      setBusy(false);
    }
  };

  const handleDeleteStory = async (id: string) => {
    const res = await fetch(`/api/stories?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
      headers: { "x-admin-passcode": passcode },
    });
    if (res.ok) {
      setStories((prev) => prev.filter((s) => s.id !== id));
      if (editingStoryId === id) {
        resetStoryForm();
      }
      setStatusMsg("Homeowner review removed.");
    }
  };

  return (
    <SiteShell festiveOffer={offer}>
      {() => (
        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
          {!unlocked ? (
            <div className="mx-auto max-w-md rounded-3xl border border-navy/10 bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-5 inline-flex rounded-2xl bg-ivory p-3 text-gold">
                <Lock className="h-6 w-6" />
              </div>
              <h1 className="font-display text-3xl font-semibold text-navy">
                Anup Interiors Studio Push
              </h1>
              <p className="mt-2 text-sm text-navy/70">
                Enter your studio passcode to push or edit work photos, manage Happy Homeowners reviews, toggle festive offers, and view consultation leads.
              </p>

              <form onSubmit={handleUnlock} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="studio-passcode"
                    className="mb-1 block text-xs font-semibold text-navy/75"
                  >
                    Studio Passcode
                  </label>
                  <input
                    id="studio-passcode"
                    type="password"
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder="Enter studio passcode"
                    required
                    className="w-full rounded-xl border border-navy/15 bg-ivory-warm px-4 py-2.5 text-base text-navy outline-none focus:border-gold sm:text-sm"
                  />
                </div>
                {authError && (
                  <p className="text-xs font-medium text-red-600">{authError}</p>
                )}
                <button
                  type="submit"
                  className="w-full rounded-full bg-navy py-3 text-sm font-semibold text-ivory transition hover:bg-navy-light"
                >
                  Unlock Studio Panel
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-10">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                    Developer &amp; Studio Manager
                  </p>
                  <h1 className="font-display text-3xl font-semibold text-navy sm:text-4xl">
                    Push Work, Reviews, Offers &amp; Leads
                  </h1>
                </div>
                {statusMsg && (
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>{statusMsg}</span>
                  </div>
                )}
              </div>

              <div className="grid gap-8 lg:grid-cols-12">
                {/* Push / Edit Work Form */}
                <form
                  ref={portfolioFormRef}
                  onSubmit={handlePushWork}
                  className={`space-y-4 rounded-3xl border bg-white p-5 shadow-sm sm:p-6 lg:col-span-7 ${
                    editingItemId ? "border-gold ring-2 ring-gold/25" : "border-navy/10"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <ImagePlus className="h-5 w-5 text-gold" />
                      <h2 className="font-display text-2xl font-semibold text-navy">
                        {editingItemId
                          ? "Edit Portfolio Listing"
                          : "Push New Completed Work"}
                      </h2>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {editingItemId && (
                        <button
                          type="button"
                          onClick={resetPortfolioForm}
                          className="inline-flex items-center gap-1 rounded-full border border-navy/15 bg-ivory-warm px-3 py-1 text-[11px] font-semibold text-navy transition hover:border-red-300 hover:text-red-600"
                        >
                          <X className="h-3.5 w-3.5" />
                          Cancel Edit
                        </button>
                      )}
                      {imagekitReady !== null && (
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold ${
                            imagekitReady
                              ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
                              : "border border-amber-200 bg-amber-50 text-amber-700"
                          }`}
                        >
                          <Cloud className="h-3.5 w-3.5" />
                          {imagekitReady
                            ? "ImageKit CDN Connected"
                            : "Local Upload Fallback"}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-xs font-semibold text-navy/75">
                        Project / Furniture Title *
                      </label>
                      <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g., Luxury Marble TV Unit with Wooden Display Cabinets"
                        required
                        className="w-full rounded-xl border border-navy/15 bg-ivory-warm px-3.5 py-2.5 text-base outline-none focus:border-gold sm:text-sm"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-semibold text-navy/75">
                        Furniture Category *
                      </label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full rounded-xl border border-navy/15 bg-ivory-warm px-3.5 py-2.5 text-base outline-none focus:border-gold sm:text-sm"
                      >
                        {PORTFOLIO_CATEGORIES.map((cat) => (
                          <option key={cat.slug} value={cat.slug}>
                            {cat.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-navy/75">
                          City *
                        </label>
                        <input
                          type="text"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="Bengaluru"
                          required
                          className="w-full rounded-xl border border-navy/15 bg-ivory-warm px-3 py-2.5 text-base outline-none focus:border-gold sm:text-sm"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-navy/75">
                          Area / Locality
                        </label>
                        <input
                          type="text"
                          value={area}
                          onChange={(e) => setArea(e.target.value)}
                          placeholder="Indiranagar"
                          className="w-full rounded-xl border border-navy/15 bg-ivory-warm px-3 py-2.5 text-base outline-none focus:border-gold sm:text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Ordered Drag-and-Drop Photo Queue */}
                  <SortableImageList
                    label="Project Photos & Display Order *"
                    items={draftImages}
                    onChange={setDraftImages}
                  />

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-navy/75">
                      Description
                    </label>
                    <textarea
                      rows={2}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Brief overview of materials, finishes, and layout..."
                      className="w-full rounded-xl border border-navy/15 bg-ivory-warm px-3.5 py-2 text-base outline-none focus:border-gold sm:text-sm"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-navy/75">
                      Key Specifications (one per line)
                    </label>
                    <textarea
                      rows={3}
                      value={features}
                      onChange={(e) => setFeatures(e.target.value)}
                      placeholder={
                        "Soft-close Hettich drawers\nQuartz countertop with waterfall edge"
                      }
                      className="w-full rounded-xl border border-navy/15 bg-ivory-warm px-3.5 py-2 text-base outline-none focus:border-gold sm:text-xs"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={busy}
                    className="w-full rounded-full bg-navy py-3 text-sm font-semibold text-ivory transition hover:bg-navy-light disabled:opacity-60"
                  >
                    {busy
                      ? "Saving..."
                      : editingItemId
                        ? "Save Listing Changes"
                        : "Push to Portfolio"}
                  </button>
                </form>

                {/* Festive Offer Manager + Leads */}
                <div className="space-y-6 lg:col-span-5">
                  <form
                    onSubmit={handleSaveOffer}
                    className="space-y-4 rounded-3xl border border-navy/10 bg-white p-5 shadow-sm sm:p-6"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Sparkles className="h-5 w-5 text-gold" />
                        <h2 className="font-display text-2xl font-semibold text-navy">
                          Festive Offer Banner
                        </h2>
                      </div>
                      <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-navy">
                        <input
                          type="checkbox"
                          checked={offer.isActive}
                          onChange={(e) =>
                            setOffer({ ...offer, isActive: e.target.checked })
                          }
                          className="h-4 w-4 accent-gold"
                        />
                        Active
                      </label>
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-semibold text-navy/75">
                        Festive Badge
                      </label>
                      <input
                        type="text"
                        value={offer.badge}
                        onChange={(e) =>
                          setOffer({ ...offer, badge: e.target.value })
                        }
                        className="w-full rounded-xl border border-navy/15 bg-ivory-warm px-3.5 py-2 text-base outline-none focus:border-gold sm:text-sm"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-semibold text-navy/75">
                        Offer Headline
                      </label>
                      <input
                        type="text"
                        value={offer.title}
                        onChange={(e) =>
                          setOffer({ ...offer, title: e.target.value })
                        }
                        className="w-full rounded-xl border border-navy/15 bg-ivory-warm px-3.5 py-2 text-base outline-none focus:border-gold sm:text-sm"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-navy/75">
                          Validity Text
                        </label>
                        <input
                          type="text"
                          value={offer.validUntil}
                          onChange={(e) =>
                            setOffer({ ...offer, validUntil: e.target.value })
                          }
                          className="w-full rounded-xl border border-navy/15 bg-ivory-warm px-3 py-2 text-base outline-none focus:border-gold sm:text-xs"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-semibold text-navy/75">
                          CTA Button
                        </label>
                        <input
                          type="text"
                          value={offer.ctaLabel}
                          onChange={(e) =>
                            setOffer({ ...offer, ctaLabel: e.target.value })
                          }
                          className="w-full rounded-xl border border-navy/15 bg-ivory-warm px-3 py-2 text-base outline-none focus:border-gold sm:text-xs"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={busy}
                      className="w-full rounded-full bg-gold py-2.5 text-xs font-semibold text-white transition hover:bg-gold-light"
                    >
                      Save Festive Banner
                    </button>
                  </form>

                  {/* Consultation Leads */}
                  <div className="rounded-3xl border border-navy/10 bg-white p-5 shadow-sm sm:p-6">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <PhoneCall className="h-5 w-5 text-gold" />
                        <h2 className="font-display text-2xl font-semibold text-navy">
                          Recent Leads ({leads.length})
                        </h2>
                      </div>
                      {whatsappAlertsReady !== null && (
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            whatsappAlertsReady
                              ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
                              : "border border-amber-200 bg-amber-50 text-amber-700"
                          }`}
                        >
                          <MessageCircle className="h-3 w-3" />
                          {whatsappAlertsReady
                            ? "WhatsApp Alerts On"
                            : "WhatsApp Alerts Pending"}
                        </span>
                      )}
                    </div>

                    {leads.length === 0 ? (
                      <p className="text-xs text-navy/60">
                        No consultation requests yet. New leads appear here automatically.
                      </p>
                    ) : (
                      <div className="max-h-72 space-y-2.5 overflow-y-auto pr-1">
                        {leads.map((lead) => {
                          const cleanPhone = lead.phone.replace(/\D/g, "");
                          const waHref = `https://wa.me/91${cleanPhone}?text=${encodeURIComponent(
                            `Hi ${lead.name}, thank you for contacting Anup Interiors regarding your ${lead.homeType} in ${lead.city}.`
                          )}`;
                          return (
                            <div
                              key={lead.id}
                              className="rounded-2xl border border-navy/10 bg-ivory-warm p-3 text-xs"
                            >
                              <div className="flex items-center justify-between font-semibold text-navy">
                                <span>{lead.name}</span>
                                <span>+91 {lead.phone}</span>
                              </div>
                              <p className="mt-1 text-navy/70">
                                {lead.homeType} • {lead.city}
                                {lead.category ? ` • ${lead.category}` : ""}
                              </p>
                              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-navy/10 pt-2">
                                <span className="text-[10px] text-navy/55">
                                  {new Date(lead.createdAt).toLocaleString(
                                    "en-IN",
                                    {
                                      dateStyle: "medium",
                                      timeStyle: "short",
                                    }
                                  )}
                                </span>
                                <div className="flex items-center gap-1.5">
                                  <a
                                    href={`tel:+91${cleanPhone}`}
                                    className="inline-flex items-center gap-1 rounded-full bg-navy px-2.5 py-1 text-[11px] font-semibold text-ivory transition hover:bg-navy-light"
                                  >
                                    <Phone className="h-3 w-3 text-gold-light" />
                                    Call
                                  </a>
                                  <a
                                    href={waHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 rounded-full bg-gold px-2.5 py-1 text-[11px] font-semibold text-white transition hover:bg-gold-light"
                                  >
                                    <MessageCircle className="h-3 w-3" />
                                    WhatsApp
                                  </a>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Current Portfolio Items */}
              <div className="rounded-3xl border border-navy/10 bg-white p-5 shadow-sm sm:p-6">
                <h2 className="font-display mb-4 text-2xl font-semibold text-navy">
                  Published Portfolio Items ({portfolio.length})
                </h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {portfolio.map((item) => {
                    const isEditingThis = editingItemId === item.id;
                    return (
                      <div
                        key={item.id}
                        className={`flex flex-col justify-between overflow-hidden rounded-2xl border bg-ivory-warm ${
                          isEditingThis
                            ? "border-gold ring-2 ring-gold/30"
                            : "border-navy/10"
                        }`}
                      >
                        <div>
                          <div className="relative">
                            <img
                              src={getOptimizedImageUrl(item.images[0], 700, 80)}
                              alt={item.title}
                              className="aspect-[4/3] w-full object-cover"
                            />
                            <span className="absolute right-2 top-2 rounded-full bg-navy/80 px-2 py-0.5 text-[10px] font-semibold text-ivory">
                              {item.images.length} photo
                              {item.images.length === 1 ? "" : "s"}
                            </span>
                          </div>
                          <div className="p-3">
                            <span className="text-[10px] font-semibold uppercase tracking-wider text-gold">
                              {item.categoryName}
                            </span>
                            <p className="mt-0.5 line-clamp-1 text-xs font-semibold text-navy">
                              {item.title}
                            </p>
                            <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-navy/65">
                              <MapPin className="h-3 w-3 text-gold" />
                              {item.area}, {item.city}
                            </p>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 border-t border-navy/10">
                          <button
                            type="button"
                            onClick={() => startEditPortfolioItem(item)}
                            className="flex items-center justify-center gap-1.5 border-r border-navy/10 py-2 text-xs font-medium text-navy transition hover:bg-gold/10 hover:text-gold"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteItem(item.id)}
                            className="flex items-center justify-center gap-1.5 py-2 text-xs font-medium text-red-600 transition hover:bg-red-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Remove
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Happy Homeowners (Reviews) Manager */}
              <div className="grid gap-8 lg:grid-cols-12">
                <form
                  ref={storyFormRef}
                  onSubmit={handleSaveStory}
                  className={`space-y-4 rounded-3xl border bg-white p-5 shadow-sm sm:p-6 lg:col-span-7 ${
                    editingStoryId
                      ? "border-gold ring-2 ring-gold/25"
                      : "border-navy/10"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <Quote className="h-5 w-5 text-gold" />
                      <h2 className="font-display text-2xl font-semibold text-navy">
                        {editingStoryId
                          ? "Edit Happy Homeowner Review"
                          : "Add Happy Homeowner Review"}
                      </h2>
                    </div>
                    {editingStoryId && (
                      <button
                        type="button"
                        onClick={resetStoryForm}
                        className="inline-flex items-center gap-1 rounded-full border border-navy/15 bg-ivory-warm px-3 py-1 text-[11px] font-semibold text-navy transition hover:border-red-300 hover:text-red-600"
                      >
                        <X className="h-3.5 w-3.5" />
                        Cancel Edit
                      </button>
                    )}
                  </div>

                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-navy/75">
                        Client Name *
                      </label>
                      <input
                        type="text"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="e.g., Mr. Rajesh Sharma"
                        required
                        className="w-full rounded-xl border border-navy/15 bg-ivory-warm px-3.5 py-2.5 text-base outline-none focus:border-gold sm:text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-navy/75">
                        Home Type *
                      </label>
                      <input
                        type="text"
                        value={homeType}
                        onChange={(e) => setHomeType(e.target.value)}
                        placeholder="e.g., 3 BHK Home"
                        required
                        className="w-full rounded-xl border border-navy/15 bg-ivory-warm px-3.5 py-2.5 text-base outline-none focus:border-gold sm:text-sm"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-navy/75">
                        City / Location *
                      </label>
                      <input
                        type="text"
                        value={storyLocation}
                        onChange={(e) => setStoryLocation(e.target.value)}
                        placeholder="Bengaluru"
                        required
                        className="w-full rounded-xl border border-navy/15 bg-ivory-warm px-3.5 py-2.5 text-base outline-none focus:border-gold sm:text-sm"
                      />
                    </div>
                  </div>

                  {/* Client Avatar Upload / URL */}
                  <div className="rounded-2xl border border-navy/10 bg-ivory-warm p-3.5">
                    <label className="mb-2 block text-xs font-semibold text-navy/75">
                      Client Photo (Avatar — optional)
                    </label>
                    <div className="flex flex-wrap items-center gap-3">
                      <img
                        src={
                          avatarPreview
                            ? avatarPreview.startsWith("blob:")
                              ? avatarPreview
                              : getOptimizedImageUrl(avatarPreview, 200, 85)
                            : "/images/anup-logo-icon-only.png"
                        }
                        alt="Client avatar preview"
                        className="h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-gold/40 bg-white"
                      />
                      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-navy/15 bg-white px-3 py-2 text-xs font-semibold text-navy transition hover:border-gold hover:text-gold">
                        <UploadCloud className="h-3.5 w-3.5 text-gold" />
                        Upload Photo
                        <input
                          ref={avatarInputRef}
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            if (avatarPreview.startsWith("blob:")) {
                              URL.revokeObjectURL(avatarPreview);
                            }
                            setAvatarFile(file);
                            setAvatarFileId(undefined);
                            setAvatarPreview(URL.createObjectURL(file));
                          }}
                          className="hidden"
                        />
                      </label>
                      <input
                        type="text"
                        value={avatarUrl}
                        onChange={(e) => {
                          setAvatarUrl(e.target.value);
                          if (!avatarFile) {
                            setAvatarPreview(e.target.value);
                            setAvatarFileId(undefined);
                          }
                        }}
                        placeholder="Or paste avatar URL"
                        className="min-w-0 flex-1 rounded-xl border border-navy/15 bg-white px-3 py-2 text-base text-navy outline-none focus:border-gold sm:text-xs"
                      />
                      {(avatarPreview || avatarUrl) && (
                        <button
                          type="button"
                          onClick={() => {
                            if (avatarPreview.startsWith("blob:")) {
                              URL.revokeObjectURL(avatarPreview);
                            }
                            setAvatarFile(null);
                            setAvatarUrl("");
                            setAvatarFileId(undefined);
                            setAvatarPreview("");
                            if (avatarInputRef.current) {
                              avatarInputRef.current.value = "";
                            }
                          }}
                          aria-label="Clear client photo"
                          className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Ordered Home Photos */}
                  <SortableImageList
                    label="Home Project Photos & Order *"
                    items={storyImages}
                    onChange={setStoryImages}
                    coverBadge={false}
                    helperText="Drag photos to arrange slideshow order."
                  />

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-navy/75">
                      Client Review / Quote *
                    </label>
                    <textarea
                      rows={3}
                      value={quote}
                      onChange={(e) => setQuote(e.target.value)}
                      placeholder="Write the homeowner's testimonial..."
                      required
                      className="w-full rounded-xl border border-navy/15 bg-ivory-warm px-3.5 py-2 text-base outline-none focus:border-gold sm:text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={busy}
                    className="w-full rounded-full bg-navy py-3 text-sm font-semibold text-ivory transition hover:bg-navy-light disabled:opacity-60"
                  >
                    {busy
                      ? "Saving..."
                      : editingStoryId
                        ? "Save Review Changes"
                        : "Publish Homeowner Review"}
                  </button>
                </form>

                {/* Existing Happy Homeowners List */}
                <div className="rounded-3xl border border-navy/10 bg-white p-5 shadow-sm sm:p-6 lg:col-span-5">
                  <div className="mb-4 flex items-center gap-2">
                    <Quote className="h-5 w-5 text-gold" />
                    <h2 className="font-display text-2xl font-semibold text-navy">
                      Happy Homeowners ({stories.length})
                    </h2>
                  </div>

                  {stories.length === 0 ? (
                    <p className="text-xs text-navy/60">
                      No homeowner reviews published yet. Add one using the form.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {stories.map((story) => {
                        const isEditingThis = editingStoryId === story.id;
                        return (
                          <div
                            key={story.id}
                            className={`overflow-hidden rounded-2xl border bg-ivory-warm ${
                              isEditingThis
                                ? "border-gold ring-2 ring-gold/30"
                                : "border-navy/10"
                            }`}
                          >
                            <div className="p-3.5">
                              <div className="flex items-center gap-3">
                                <img
                                  src={getOptimizedImageUrl(
                                    story.avatar ||
                                      "/images/anup-logo-icon-only.png",
                                    200,
                                    85
                                  )}
                                  alt={story.clientName}
                                  className="h-11 w-11 shrink-0 rounded-full object-cover ring-2 ring-gold/40 bg-white"
                                />
                                <div className="min-w-0 flex-1">
                                  <p className="truncate text-sm font-semibold text-navy">
                                    {story.clientName}
                                  </p>
                                  <p className="text-[11px] text-navy/65">
                                    {story.homeType} • {story.location} •{" "}
                                    {story.images.length} photo
                                    {story.images.length === 1 ? "" : "s"}
                                  </p>
                                </div>
                              </div>
                              <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-navy/75">
                                &ldquo;{story.quote}&rdquo;
                              </p>
                            </div>
                            <div className="grid grid-cols-2 border-t border-navy/10 bg-white">
                              <button
                                type="button"
                                onClick={() => startEditStory(story)}
                                className="flex items-center justify-center gap-1.5 border-r border-navy/10 py-2 text-xs font-medium text-navy transition hover:bg-gold/10 hover:text-gold"
                              >
                                <Pencil className="h-3.5 w-3.5" />
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteStory(story.id)}
                                className="flex items-center justify-center gap-1.5 py-2 text-xs font-medium text-red-600 transition hover:bg-red-50"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                                Remove
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </section>
      )}
    </SiteShell>
  );
}
