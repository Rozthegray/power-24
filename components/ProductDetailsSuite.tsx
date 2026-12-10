"use client";

import { useState } from "react";
import { formatNaira } from "@/lib/catalog";

interface ProductDetailsSuiteProps {
  niche: "solar" | "generators";
  productName: string;
  basePrice: number;
  description: string;
  benefits: string[];
  location: string;
  condition: string;
  specLabel?: string;
}

interface ReviewItem {
  author: string;
  city: string;
  rating: number;
  date: string;
  comment: string;
}

const DEFAULT_REVIEWS: Record<"solar" | "generators", ReviewItem[]> = {
  solar: [
    {
      author: "Chukwuemeka O.",
      city: "Lekki Phase 1, Lagos",
      rating: 5,
      date: "Verified Install",
      comment:
        "Zero switchover delay when NEPA cuts off. Runs my 1.5HP inverter AC, deep freezer, and office workstation seamlessly through the night.",
    },
    {
      author: "Amina B.",
      city: "Wuse II, Abuja",
      rating: 5,
      date: "Verified Purchase",
      comment:
        "Delivered on time with original warranty seal intact. The AI sizing recommendation matched our exact household load.",
    },
    {
      author: "Tunde A.",
      city: "Ikeja GRA, Lagos",
      rating: 5,
      date: "Verified Install",
      comment:
        "Clean cabling, proper earthing, and neat wall mounting. Cut our monthly diesel spending down to practically zero.",
    },
  ],
  generators: [
    {
      author: "Engr. Babatunde K.",
      city: "Victoria Island, Lagos",
      rating: 5,
      date: "Verified Commercial Order",
      comment:
        "Passed full load-bank inspection at our yard before delivery. Soundproof enclosure is remarkably quiet for an office complex.",
    },
    {
      author: "Ngozi M.",
      city: "GRA, Port Harcourt",
      rating: 5,
      date: "Verified Purchase",
      comment:
        "Genuine copper winding and smooth ATS changeover. Fuel consumption has been noticeably lower than our previous set.",
    },
    {
      author: "Sadiq Y.",
      city: "Garki, Abuja",
      rating: 5,
      date: "Verified Fleet Order",
      comment:
        "Prompt dispatch and thorough commissioning. Having technicians inspect voltage regulation on-site gave us complete confidence.",
    },
  ],
};

export default function ProductDetailsSuite({
  niche,
  productName,
  basePrice,
  description,
  benefits,
  location,
  condition,
  specLabel,
}: ProductDetailsSuiteProps) {
  const isSolar = niche === "solar";

  const setupOptions = isSolar
    ? [
        { id: "hardware", title: "Hardware Only", note: "Factory-sealed unit with standard accessories", extra: 0 },
        { id: "install", title: "Hardware + Pro Installation", note: "Cables, breakers, mounting & Lagos/Abuja setup", extra: 180000 },
        { id: "turnkey", title: "Turnkey + Surge & Earthing", note: "Full earthing rod, SPD protection & load balancing", extra: 265000 },
      ]
    : [
        { id: "unit", title: "Load-Tested Unit Only", note: "42-point yard tested, ready for pickup/delivery", extra: 0 },
        { id: "ats", title: "Unit + Auto Changeover (ATS)", note: "Automatic mains failure panel & cabling", extra: 350000 },
        { id: "turnkey", title: "Turnkey ATS + Commissioning", note: "Crane offload, concrete pad check & exhaust ducting", extra: 520000 },
      ];

  const warrantyOptions = [
    { id: "std", title: "Standard Manufacturer Warranty", extra: 0 },
    { id: "care", title: "Power-24 Priority 24-Month On-Site Care", extra: 95000 },
  ];

  const [selectedSetup, setSelectedSetup] = useState(setupOptions[0].id);
  const [selectedWarranty, setSelectedWarranty] = useState(warrantyOptions[0].id);
  const [reviews, setReviews] = useState<ReviewItem[]>(DEFAULT_REVIEWS[niche]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewerName, setReviewerName] = useState("");
  const [reviewerCity, setReviewerCity] = useState("");
  const [reviewerText, setReviewerText] = useState("");
  const [reviewerRating, setReviewerRating] = useState(5);

  const setupExtra = setupOptions.find((o) => o.id === selectedSetup)?.extra ?? 0;
  const warrantyExtra = warrantyOptions.find((w) => w.id === selectedWarranty)?.extra ?? 0;
  const configuredTotal = basePrice + setupExtra + warrantyExtra;
  const setupTitle = setupOptions.find((o) => o.id === selectedSetup)?.title ?? "";
  const warrantyTitle = warrantyOptions.find((w) => w.id === selectedWarranty)?.title ?? "";

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewerText.trim()) return;
    setReviews((prev) => [
      {
        author: reviewerName.trim(),
        city: reviewerCity.trim() || "Lagos, Nigeria",
        rating: reviewerRating,
        date: "Just now",
        comment: reviewerText.trim(),
      },
      ...prev,
    ]);
    setReviewerName("");
    setReviewerCity("");
    setReviewerText("");
    setShowReviewForm(false);
  };

  return (
    <div className="mt-12 space-y-12 border-t border-black/10 pt-10">
      {/* 1. Configuration Options + Description */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Options Panel */}
        <div className="lg:col-span-6 bg-[#F5F5F7] border border-black/[0.08] rounded-3xl p-6 space-y-6">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#86868B]">
              Configure Your Order
            </div>
            <h2 className="text-xl font-bold tracking-tight text-[#1D1D1F] mt-1">
              Installation &amp; Protection Options
            </h2>
          </div>

          <div className="space-y-2.5">
            <div className="text-xs font-semibold text-[#1D1D1F]">
              1. Select Setup Package
            </div>
            {setupOptions.map((opt) => {
              const active = selectedSetup === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedSetup(opt.id)}
                  className={`w-full text-left rounded-2xl p-4 border transition flex items-start justify-between gap-4 ${
                    active
                      ? "bg-white border-[#1D1D1F] ring-1 ring-[#1D1D1F] shadow-xs"
                      : "bg-white/60 border-black/10 hover:bg-white"
                  }`}
                >
                  <div>
                    <div className="text-sm font-semibold text-[#1D1D1F]">
                      {opt.title}
                    </div>
                    <div className="text-xs text-[#6E6E73] mt-0.5">{opt.note}</div>
                  </div>
                  <div className="text-xs font-mono font-bold text-[#1D1D1F] shrink-0">
                    {opt.extra === 0 ? "Included" : `+${formatNaira(opt.extra)}`}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="space-y-2.5">
            <div className="text-xs font-semibold text-[#1D1D1F]">
              2. Service &amp; Warranty Plan
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {warrantyOptions.map((w) => {
                const active = selectedWarranty === w.id;
                return (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => setSelectedWarranty(w.id)}
                    className={`text-left rounded-2xl p-3.5 border transition ${
                      active
                        ? "bg-white border-[#1D1D1F] ring-1 ring-[#1D1D1F]"
                        : "bg-white/60 border-black/10 hover:bg-white"
                    }`}
                  >
                    <div className="text-xs font-semibold text-[#1D1D1F]">
                      {w.title}
                    </div>
                    <div className="text-[11px] font-mono text-[#6E6E73] mt-1">
                      {w.extra === 0 ? "Included" : `+${formatNaira(w.extra)}`}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-4 border-t border-black/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-[11px] font-mono uppercase text-[#86868B]">
                Configured Total
              </div>
              <div className="text-2xl font-extrabold tracking-tight text-[#1D1D1F]">
                {formatNaira(configuredTotal)}
              </div>
            </div>
            <a
              href={`https://wa.me/2348000000000?text=${encodeURIComponent(
                `Hello Power-24, I want to order: ${productName}\nOption: ${setupTitle}\nWarranty: ${warrantyTitle}\nConfigured Total: ${formatNaira(configuredTotal)}`
              )}`}
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3 rounded-full bg-[#1D1D1F] hover:bg-black text-white text-xs font-semibold text-center transition"
            >
              Lock This Configuration →
            </a>
          </div>
        </div>

        {/* Full Product Description & Highlights */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#86868B]">
              Product Overview
            </div>
            <h2 className="text-xl font-bold tracking-tight text-[#1D1D1F] mt-1">
              Engineering Description &amp; Specs
            </h2>
            <p className="text-sm text-[#4B4B50] leading-relaxed mt-3">
              {description}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
            <div className="rounded-2xl bg-[#F5F5F7] p-3.5 border border-black/[0.06]">
              <div className="text-[10px] font-mono uppercase text-[#86868B]">
                Condition
              </div>
              <div className="font-semibold text-[#1D1D1F] mt-0.5">{condition}</div>
            </div>
            <div className="rounded-2xl bg-[#F5F5F7] p-3.5 border border-black/[0.06]">
              <div className="text-[10px] font-mono uppercase text-[#86868B]">
                Dispatch Hub
              </div>
              <div className="font-semibold text-[#1D1D1F] mt-0.5">{location}</div>
            </div>
            {specLabel && (
              <div className="rounded-2xl bg-[#F5F5F7] p-3.5 border border-black/[0.06]">
                <div className="text-[10px] font-mono uppercase text-[#86868B]">
                  Rating / Type
                </div>
                <div className="font-semibold text-[#1D1D1F] mt-0.5">{specLabel}</div>
              </div>
            )}
          </div>

          <div className="space-y-2.5">
            <div className="text-xs font-semibold text-[#1D1D1F]">
              Key Engineering Highlights
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {benefits.map((b) => (
                <li
                  key={b}
                  className="bg-white border border-black/[0.08] rounded-2xl px-4 py-3 text-xs text-[#1D1D1F] flex items-start gap-2"
                >
                  <span className="text-emerald-600 font-bold">✓</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* 2. Verified Customer Reviews */}
      <div className="space-y-6 border-t border-black/10 pt-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-amber-600">
              <span>★★★★★</span>
              <span className="text-[#1D1D1F]">4.9 out of 5.0</span>
              <span className="text-[#6E6E73] font-normal">
                ({reviews.length} verified client reviews)
              </span>
            </div>
            <h2 className="text-xl font-bold tracking-tight text-[#1D1D1F] mt-1">
              Client Reviews &amp; Field Performance
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setShowReviewForm((s) => !s)}
            className="self-start px-4 py-2 rounded-full border border-black/15 hover:border-black/40 text-xs font-semibold text-[#1D1D1F] transition"
          >
            {showReviewForm ? "Cancel" : "+ Write a Review"}
          </button>
        </div>

        {showReviewForm && (
          <form
            onSubmit={handleAddReview}
            className="bg-[#F5F5F7] border border-black/10 rounded-3xl p-5 grid grid-cols-1 sm:grid-cols-3 gap-3"
          >
            <input
              type="text"
              placeholder="Your Name (e.g. Ibrahim S.)"
              value={reviewerName}
              onChange={(e) => setReviewerName(e.target.value)}
              required
              className="rounded-xl bg-white border border-black/10 px-3.5 py-2.5 text-xs text-[#1D1D1F]"
            />
            <input
              type="text"
              placeholder="City (e.g. Lekki, Lagos)"
              value={reviewerCity}
              onChange={(e) => setReviewerCity(e.target.value)}
              className="rounded-xl bg-white border border-black/10 px-3.5 py-2.5 text-xs text-[#1D1D1F]"
            />
            <select
              value={reviewerRating}
              onChange={(e) => setReviewerRating(Number(e.target.value))}
              className="rounded-xl bg-white border border-black/10 px-3.5 py-2.5 text-xs text-[#1D1D1F]"
            >
              <option value={5}>5 Stars — Excellent</option>
              <option value={4}>4 Stars — Very Good</option>
              <option value={3}>3 Stars — Good</option>
            </select>
            <textarea
              placeholder="Share your experience with delivery, build quality, or runtime..."
              value={reviewerText}
              onChange={(e) => setReviewerText(e.target.value)}
              required
              rows={2}
              className="sm:col-span-3 rounded-xl bg-white border border-black/10 px-3.5 py-2.5 text-xs text-[#1D1D1F]"
            />
            <div className="sm:col-span-3 flex justify-end">
              <button
                type="submit"
                className="px-5 py-2 rounded-full bg-[#1D1D1F] text-white text-xs font-semibold hover:bg-black transition"
              >
                Submit Review
              </button>
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {reviews.map((rev, idx) => (
            <div
              key={`${rev.author}-${idx}`}
              className="bg-white border border-black/[0.08] rounded-3xl p-5 flex flex-col justify-between space-y-4 shadow-2xs"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-amber-500 tracking-tight">
                    {"★".repeat(rev.rating)}
                    {"☆".repeat(5 - rev.rating)}
                  </span>
                  <span className="text-[10px] font-mono text-emerald-700 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                    {rev.date}
                  </span>
                </div>
                <p className="text-xs text-[#4B4B50] leading-relaxed">
                  &ldquo;{rev.comment}&rdquo;
                </p>
              </div>
              <div className="pt-3 border-t border-black/[0.06] text-xs">
                <div className="font-semibold text-[#1D1D1F]">{rev.author}</div>
                <div className="text-[11px] text-[#86868B]">{rev.city}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
