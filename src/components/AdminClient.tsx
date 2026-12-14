"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Cloud,
  ImagePlus,
  Lock,
  MapPin,
  MessageCircle,
  Phone,
  PhoneCall,
  Sparkles,
  Trash2,
  UploadCloud,
} from "lucide-react";
import {
  FestiveOffer,
  PORTFOLIO_CATEGORIES,
  PortfolioItem,
} from "@/data/siteData";
import { compressImageBeforeUpload } from "@/lib/imageOptimizer";
import { getOptimizedImageUrl } from "@/lib/imageUrl";
import type { ConsultationLead } from "@/lib/store";
import SiteShell from "./SiteShell";

interface AdminClientProps {
  initialOffer: FestiveOffer;
  initialPortfolio: PortfolioItem[];
}

export default function AdminClient({
  initialOffer,
  initialPortfolio,
}: AdminClientProps) {
  const [passcode, setPasscode] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [authError, setAuthError] = useState("");

  const [offer, setOffer] = useState<FestiveOffer>(initialOffer);
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>(initialPortfolio);
  const [leads, setLeads] = useState<ConsultationLead[]>([]);

  // Push work form state
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState(PORTFOLIO_CATEGORIES[0].slug);
  const [city, setCity] = useState("Bengaluru");
  const [area, setArea] = useState("");
  const [description, setDescription] = useState("");
  const [features, setFeatures] = useState("");
  const [imageUrls, setImageUrls] = useState("");
  const [files, setFiles] = useState<FileList | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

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

  const fetchImageKitStatus = async (code: string) => {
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
            fetchImageKitStatus(saved);
          }
        })
        .catch(() => {});
    }
  }, []);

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
      fetchImageKitStatus(passcode);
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
    setBusy(true);
    setStatusMsg("");
    try {
      const pastedUrls = imageUrls
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean);
      const selectedFiles = files ? Array.from(files) : [];

      const optimizedFiles: File[] = [];
      for (let i = 0; i < selectedFiles.length; i++) {
        setStatusMsg(
          `Optimizing photo ${i + 1} of ${selectedFiles.length} for fast upload...`
        );
        optimizedFiles.push(await compressImageBeforeUpload(selectedFiles[i]));
      }

      let useImageKit = false;
      if (optimizedFiles.length > 0) {
        const probeRes = await fetch("/api/imagekit/auth", {
          headers: { "x-admin-passcode": passcode },
        });
        if (probeRes.ok) {
          const probeData = await probeRes.json();
          useImageKit = Boolean(probeData.configured);
          setImagekitReady(useImageKit);
        }
      }

      let res: Response;

      if (optimizedFiles.length > 0 && useImageKit) {
        const uploadedUrls: string[] = [...pastedUrls];
        const uploadedFileIds: string[] = [];

        for (let i = 0; i < optimizedFiles.length; i++) {
          setStatusMsg(
            `Uploading photo ${i + 1} of ${optimizedFiles.length} to ImageKit CDN...`
          );
          // Fetch a fresh single-use auth token per file upload
          const authRes = await fetch("/api/imagekit/auth", {
            headers: { "x-admin-passcode": passcode },
          });
          if (!authRes.ok) {
            throw new Error("Could not authorize ImageKit upload.");
          }
          const auth = await authRes.json();

          const ikForm = new FormData();
          ikForm.append("file", optimizedFiles[i]);
          ikForm.append("fileName", optimizedFiles[i].name);
          ikForm.append("publicKey", auth.publicKey);
          ikForm.append("signature", auth.signature);
          ikForm.append("expire", String(auth.expire));
          ikForm.append("token", auth.token);
          ikForm.append("folder", auth.folder);
          ikForm.append("useUniqueFileName", "true");

          const ikRes = await fetch(
            "https://upload.imagekit.io/api/v1/files/upload",
            {
              method: "POST",
              body: ikForm,
            }
          );
          const ikData = await ikRes.json();
          if (!ikRes.ok) {
            throw new Error(ikData.message || "ImageKit upload failed");
          }
          uploadedUrls.push(ikData.url);
          if (ikData.fileId) {
            uploadedFileIds.push(ikData.fileId);
          }
        }

        res = await fetch("/api/portfolio", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-admin-passcode": passcode,
          },
          body: JSON.stringify({
            title,
            category,
            city,
            area,
            description,
            features: features
              .split("\n")
              .map((f) => f.trim())
              .filter(Boolean),
            images: uploadedUrls,
            imageFileIds: uploadedFileIds,
          }),
        });
      } else {
        const formData = new FormData();
        formData.append("title", title);
        formData.append("category", category);
        formData.append("city", city);
        formData.append("area", area);
        formData.append("description", description);
        formData.append("features", features);
        formData.append("imageUrls", imageUrls);
        optimizedFiles.forEach((f) => formData.append("files", f));

        res = await fetch("/api/portfolio", {
          method: "POST",
          headers: { "x-admin-passcode": passcode },
          body: formData,
        });
      }

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");

      setPortfolio((prev) => [data.item, ...prev]);
      setTitle("");
      setArea("");
      setDescription("");
      setFeatures("");
      setImageUrls("");
      setFiles(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
      setStatusMsg(`Published "${data.item.title}" to portfolio!`);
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
      setStatusMsg("Portfolio item removed.");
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
                Enter your studio passcode to push new work photos, toggle festive offers, and view consultation leads.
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
                    Developer & Studio Manager
                  </p>
                  <h1 className="font-display text-4xl font-semibold text-navy">
                    Push Work, Offers & Leads
                  </h1>
                </div>
                {statusMsg && (
                  <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-700 border border-emerald-200">
                    <CheckCircle2 className="h-4 w-4" />
                    {statusMsg}
                  </div>
                )}
              </div>

              <div className="grid gap-8 lg:grid-cols-12">
                {/* Push New Work Form */}
                <form
                  onSubmit={handlePushWork}
                  className="space-y-4 rounded-3xl border border-navy/10 bg-white p-6 shadow-sm lg:col-span-7"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <ImagePlus className="h-5 w-5 text-gold" />
                      <h2 className="font-display text-2xl font-semibold text-navy">
                        Push New Completed Work
                      </h2>
                    </div>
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

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-xs font-semibold text-navy/75">
                        Project / Furniture Title *
                      </label>
                      <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g., Fluted Walnut & Navy Island Kitchen"
                        required
                        className="w-full rounded-xl border border-navy/15 bg-ivory-warm px-3.5 py-2.5 text-sm outline-none focus:border-gold"
                      />
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-semibold text-navy/75">
                        Furniture Category *
                      </label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full rounded-xl border border-navy/15 bg-ivory-warm px-3.5 py-2.5 text-sm outline-none focus:border-gold"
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
                          className="w-full rounded-xl border border-navy/15 bg-ivory-warm px-3 py-2.5 text-sm outline-none focus:border-gold"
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
                          className="w-full rounded-xl border border-navy/15 bg-ivory-warm px-3 py-2.5 text-sm outline-none focus:border-gold"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-navy/75">
                      Upload Photos (JPG/PNG/WebP)
                    </label>
                    <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed border-navy/25 bg-ivory-warm p-5 text-center transition hover:border-gold">
                      <UploadCloud className="h-6 w-6 text-gold" />
                      <span className="mt-1.5 text-xs font-semibold text-navy">
                        {files && files.length > 0
                          ? `${files.length} image(s) selected`
                          : "Click to select project images"}
                      </span>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={(e) => setFiles(e.target.files)}
                        className="hidden"
                      />
                    </label>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-navy/75">
                      Or Paste Image URLs (one per line)
                    </label>
                    <textarea
                      rows={2}
                      value={imageUrls}
                      onChange={(e) => setImageUrls(e.target.value)}
                      placeholder="/modular-kitchen/50.jpg"
                      className="w-full rounded-xl border border-navy/15 bg-ivory-warm px-3.5 py-2 text-xs outline-none focus:border-gold"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-semibold text-navy/75">
                      Description
                    </label>
                    <textarea
                      rows={2}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Brief overview of materials, finishes, and layout..."
                      className="w-full rounded-xl border border-navy/15 bg-ivory-warm px-3.5 py-2 text-sm outline-none focus:border-gold"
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
                      placeholder={"Soft-close Hettich drawers\nQuartz countertop with waterfall edge"}
                      className="w-full rounded-xl border border-navy/15 bg-ivory-warm px-3.5 py-2 text-xs outline-none focus:border-gold"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={busy}
                    className="w-full rounded-full bg-navy py-3 text-sm font-semibold text-ivory transition hover:bg-navy-light disabled:opacity-60"
                  >
                    {busy ? "Publishing..." : "Push to Portfolio"}
                  </button>
                </form>

                {/* Festive Offer Manager + Leads */}
                <div className="space-y-6 lg:col-span-5">
                  <form
                    onSubmit={handleSaveOffer}
                    className="space-y-4 rounded-3xl border border-navy/10 bg-white p-6 shadow-sm"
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
                        className="w-full rounded-xl border border-navy/15 bg-ivory-warm px-3.5 py-2 text-sm outline-none focus:border-gold"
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
                        className="w-full rounded-xl border border-navy/15 bg-ivory-warm px-3.5 py-2 text-sm outline-none focus:border-gold"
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
                          className="w-full rounded-xl border border-navy/15 bg-ivory-warm px-3 py-2 text-xs outline-none focus:border-gold"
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
                          className="w-full rounded-xl border border-navy/15 bg-ivory-warm px-3 py-2 text-xs outline-none focus:border-gold"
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
                  <div className="rounded-3xl border border-navy/10 bg-white p-6 shadow-sm">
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
              <div className="rounded-3xl border border-navy/10 bg-white p-6 shadow-sm">
                <h2 className="font-display mb-4 text-2xl font-semibold text-navy">
                  Published Portfolio Items ({portfolio.length})
                </h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {portfolio.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between overflow-hidden rounded-2xl border border-navy/10 bg-ivory-warm"
                    >
                      <div>
                        <img
                          src={getOptimizedImageUrl(item.images[0], 700, 80)}
                          alt={item.title}
                          className="aspect-[4/3] w-full object-cover"
                        />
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
                      <button
                        type="button"
                        onClick={() => handleDeleteItem(item.id)}
                        className="flex items-center justify-center gap-1.5 border-t border-navy/10 py-2 text-xs font-medium text-red-600 transition hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </section>
      )}
    </SiteShell>
  );
}
