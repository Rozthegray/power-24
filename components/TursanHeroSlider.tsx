"use client";

import { useEffect, useState } from "react";

export interface SlideSpecRef {
  code: string;
  label: string;
  title: string;
  desc: string;
  metrics: { k: string; v: string }[];
}

export interface HeroSlideItem {
  id: string;
  layout: "overview" | "capacity" | "callout" | "metrics";
  tag: string;
  headline: string;
  highlight: string;
  statValue?: string;
  subtitle: string;
  telemetry: string;
  glow: string;
  image: string;
  imgTransform: string;
  gridSpecs?: { label: string; value: string; accent?: boolean }[];
  refs: SlideSpecRef[];
}

interface TursanHeroSliderProps {
  slides: HeroSlideItem[];
  theme: "solar" | "generators";
  onPrimaryAction: () => void;
  onAgentAction: () => void;
  primaryLabel: string;
}

export default function TursanHeroSlider({
  slides,
  theme,
  onPrimaryAction,
  onAgentAction,
  primaryLabel,
}: TursanHeroSliderProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [activeRef, setActiveRef] = useState<SlideSpecRef | null>(null);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const isSolar = theme === "solar";
  const accentText = isSolar ? "text-amber-600" : "text-red-600";
  const accentGradient = isSolar
    ? "from-amber-500 via-orange-500 to-amber-600"
    : "from-red-600 via-rose-600 to-red-700";
  const accentBadge = isSolar
    ? "text-amber-900 bg-amber-500/12 border-amber-500/25"
    : "text-red-800 bg-red-500/10 border-red-500/20";
  const accentBorder = isSolar ? "border-amber-500" : "border-red-600";
  const accentDot = isSolar ? "bg-amber-500" : "bg-red-600";
  const accentBar = isSolar ? "bg-amber-500" : "bg-red-600";
  const primaryBtn = isSolar
    ? "bg-[#1D1D1F] hover:bg-black text-white"
    : "bg-red-600 hover:bg-red-700 text-white";

  const goTo = (idx: number) => {
    const len = slides.length;
    setActiveIdx(((idx % len) + len) % len);
    setProgress(0);
  };

  useEffect(() => {
    if (!playing || activeRef) return;
    const stepMs = 80;
    const durationMs = 6000;
    const id = setInterval(() => {
      setProgress((prev) => {
        if (prev + (stepMs / durationMs) * 100 >= 100) {
          setActiveIdx((cur) => (cur + 1) % slides.length);
          return 0;
        }
        return prev + (stepMs / durationMs) * 100;
      });
    }, stepMs);
    return () => clearInterval(id);
  }, [playing, activeRef, slides.length]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (typeof window !== "undefined" && window.innerWidth < 1024) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
    setParallax({ x: nx, y: ny });
  };

  const slide = slides[activeIdx];

  const renderRefChips = () => (
    <div className="flex flex-wrap gap-2 pt-1">
      {slide.refs.map((ref) => (
        <button
          key={ref.code}
          type="button"
          onClick={() => setActiveRef(ref)}
          className="group bg-white/90 hover:bg-white border border-black/[0.08] hover:border-black/25 rounded-full px-3.5 py-1.5 flex items-center gap-2 text-xs shadow-2xs transition-all"
        >
          <span className={`font-mono text-[10px] font-bold ${accentText}`}>
            {ref.code}
          </span>
          <span className="text-[#1D1D1F] font-medium">{ref.label}</span>
          <span className="text-[#86868B] group-hover:text-[#1D1D1F] transition-colors">
            +
          </span>
        </button>
      ))}
    </div>
  );

  const renderCtaRow = () => (
    <div className="flex flex-wrap items-center gap-3 pt-2">
      <button
        type="button"
        onClick={onPrimaryAction}
        className={`px-6 py-3 rounded-full text-sm font-semibold tracking-tight transition shadow-sm ${primaryBtn}`}
      >
        {primaryLabel}
      </button>
      <button
        type="button"
        onClick={onAgentAction}
        className="px-5 py-3 rounded-full bg-white hover:bg-[#F5F5F7] border border-black/15 text-[#1D1D1F] text-sm font-semibold tracking-tight flex items-center gap-2 transition shadow-2xs"
      >
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        Ask 24/7 AI Engineer
      </button>
    </div>
  );

  const renderSlideCopy = () => {
    if (slide.layout === "capacity") {
      return (
        <div className="space-y-5">
          <div
            className={`text-6xl sm:text-7xl lg:text-[5.5rem] font-extrabold tracking-[-0.055em] leading-[0.9] bg-gradient-to-r ${accentGradient} bg-clip-text text-transparent`}
          >
            {slide.statValue || slide.highlight}
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.04em] text-[#1D1D1F] leading-[1.06]">
            {slide.headline}{" "}
            <span className="text-[#6E6E73] font-semibold">{slide.highlight}</span>
          </h1>
          <p className="text-base sm:text-lg text-[#6E6E73] leading-relaxed max-w-lg">
            {slide.subtitle}
          </p>
          {renderRefChips()}
          {renderCtaRow()}
        </div>
      );
    }

    if (slide.layout === "callout") {
      return (
        <div className="space-y-5">
          <div className={`border-l-4 ${accentBorder} pl-4`}>
            <div
              className={`text-[11px] font-mono uppercase tracking-[0.2em] font-bold mb-1 ${accentText}`}
            >
              {slide.tag}
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-bold tracking-[-0.04em] text-[#1D1D1F] leading-[1.05]">
              {slide.headline}
              <br />
              <span className={`bg-gradient-to-r ${accentGradient} bg-clip-text text-transparent`}>
                {slide.highlight}
              </span>
            </h1>
          </div>
          <div className="grid grid-cols-2 gap-3 max-w-md">
            {(slide.gridSpecs || []).map((g) => (
              <div
                key={g.label}
                className="bg-white/90 border border-black/[0.08] rounded-2xl p-3.5 shadow-2xs"
              >
                <div className="text-[10px] font-mono font-semibold text-[#86868B] uppercase tracking-wider">
                  {g.label}
                </div>
                <div
                  className={`text-lg font-bold tracking-tight mt-0.5 ${
                    g.accent ? accentText : "text-[#1D1D1F]"
                  }`}
                >
                  {g.value}
                </div>
              </div>
            ))}
          </div>
          {renderRefChips()}
          {renderCtaRow()}
        </div>
      );
    }

    if (slide.layout === "metrics") {
      return (
        <div className="space-y-5">
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full border text-[11px] font-semibold uppercase tracking-wider ${accentBadge}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${accentDot}`} />
            {slide.tag}
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] tracking-[-0.045em] leading-[1.03] text-[#1D1D1F]">
            <span className="font-semibold">{slide.headline}</span>{" "}
            <span className={`font-extrabold bg-gradient-to-r ${accentGradient} bg-clip-text text-transparent`}>
              {slide.highlight}
            </span>
          </h1>
          <div className="grid grid-cols-3 gap-4 max-w-lg border-y border-black/10 py-4">
            {(slide.gridSpecs || []).map((m) => (
              <div key={m.label}>
                <div
                  className={`text-2xl sm:text-3xl font-bold tracking-tight ${
                    m.accent ? accentText : "text-[#1D1D1F]"
                  }`}
                >
                  {m.value}
                </div>
                <div className="text-[11px] text-[#6E6E73] font-medium mt-0.5">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
          {renderRefChips()}
          {renderCtaRow()}
        </div>
      );
    }

    return (
      <div className="space-y-5">
        <div
          className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full border text-[11px] font-mono tracking-[0.16em] font-semibold ${accentBadge}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${accentDot}`} />
          {slide.tag}
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-[3.85rem] font-bold tracking-[-0.045em] leading-[1.02] text-[#1D1D1F]">
          {slide.headline}
          <br />
          <span className={`bg-gradient-to-r ${accentGradient} bg-clip-text text-transparent`}>
            {slide.highlight}
          </span>
        </h1>
        <p className="text-base sm:text-lg text-[#6E6E73] leading-relaxed max-w-lg">
          {slide.subtitle}
        </p>
        {renderRefChips()}
        {renderCtaRow()}
      </div>
    );
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden bg-[#FBFBFD] border-b border-black/[0.08]"
    >
      {/* Subtle Apple-style Studio Glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-70 transition-all duration-1000 ease-out"
        style={{ background: slide.glow }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 pt-6 pb-12 lg:py-14">
        {/* Top Minimalist Flyer Strip */}
        <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.16em] text-[#86868B] pb-6 mb-6 border-b border-black/[0.06]">
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${accentDot}`} />
            <span className="font-semibold text-[#1D1D1F]">
              {isSolar ? "SunGrid NG • Flagship Solar" : "NaijaPower.NG • Industrial Series"}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden sm:inline">42-Point Load Tested</span>
            <span className="text-[#1D1D1F] font-bold">
              0{activeIdx + 1} / 0{slides.length}
            </span>
          </div>
        </div>

        {/* Main Keynote Banner Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col justify-center">
            {renderSlideCopy()}
          </div>

          <div className="lg:col-span-6">
            <div
              className="relative bg-gradient-to-b from-white to-[#F5F5F7] rounded-[32px] border border-black/[0.08] p-6 sm:p-8 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.08)] transition-transform duration-300 ease-out"
              style={{
                transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
              }}
            >
              {/* Soft Studio Spotlight Behind Product */}
              <div
                className={`absolute inset-10 rounded-full blur-3xl opacity-25 pointer-events-none ${
                  isSolar ? "bg-amber-300" : "bg-red-300"
                }`}
              />

              <div className="relative h-[260px] sm:h-[340px] flex items-center justify-center overflow-hidden">
                <img
                  src={slide.image}
                  alt={`${slide.headline} ${slide.highlight}`}
                  style={{
                    transform: slide.imgTransform,
                    mixBlendMode: "multiply",
                  }}
                  className="max-h-full max-w-full object-contain select-none transition-transform duration-700 ease-out drop-shadow-xl"
                />
              </div>

              {/* Clean Footer Strip Inside Flyer Card (Never Overlaps Image) */}
              <div className="mt-5 pt-4 border-t border-black/[0.06] flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className={`w-2 h-2 rounded-full shrink-0 animate-pulse ${accentDot}`} />
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[#86868B]">
                      Spec Telemetry
                    </div>
                    <div className="text-xs font-semibold text-[#1D1D1F] truncate">
                      {slide.telemetry}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onAgentAction}
                  className="shrink-0 text-xs font-semibold text-[#1D1D1F] hover:opacity-70 transition"
                >
                  Live Quote →
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Apple-Style Pill Controls */}
        <div className="mt-10 flex justify-center">
          <div className="bg-white/90 backdrop-blur-xl border border-black/[0.08] rounded-full px-3 py-1.5 flex items-center gap-2.5 shadow-sm">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause autoplay" : "Play autoplay"}
              className="w-7 h-7 rounded-full bg-[#F5F5F7] hover:bg-black/10 text-[#1D1D1F] flex items-center justify-center text-[10px] font-bold transition"
            >
              {playing ? "❚❚" : "▶"}
            </button>

            <button
              type="button"
              onClick={() => goTo(activeIdx - 1)}
              aria-label="Previous slide"
              className="w-7 h-7 rounded-full hover:bg-[#F5F5F7] text-[#1D1D1F] text-sm font-bold flex items-center justify-center"
            >
              ‹
            </button>

            <div className="flex items-center gap-1.5 px-1">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Slide ${idx + 1}`}
                  onClick={() => goTo(idx)}
                  className={`relative h-1.5 rounded-full overflow-hidden bg-black/15 transition-all duration-300 ${
                    idx === activeIdx ? "w-9" : "w-2 hover:bg-black/30"
                  }`}
                >
                  {idx === activeIdx && (
                    <span
                      className={`block h-full rounded-full ${accentBar}`}
                      style={{ width: `${progress}%` }}
                    />
                  )}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => goTo(activeIdx + 1)}
              aria-label="Next slide"
              className="w-7 h-7 rounded-full hover:bg-[#F5F5F7] text-[#1D1D1F] text-sm font-bold flex items-center justify-center"
            >
              ›
            </button>
          </div>
        </div>
      </div>

      {/* Spec Modal */}
      {activeRef && (
        <div
          onClick={() => setActiveRef(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 border border-black/10 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-4">
              <span
                className={`font-mono text-xs px-2.5 py-1 rounded-full border font-semibold ${accentBadge}`}
              >
                {activeRef.code}
              </span>
              <button
                type="button"
                onClick={() => setActiveRef(null)}
                className="w-8 h-8 rounded-full bg-[#F5F5F7] hover:bg-black/10 flex items-center justify-center text-xs font-bold text-[#1D1D1F]"
              >
                ✕
              </button>
            </div>
            <h3 className="text-xl font-bold tracking-tight text-[#1D1D1F] mb-2">
              {activeRef.title}
            </h3>
            <p className="text-sm text-[#6E6E73] leading-relaxed mb-5">
              {activeRef.desc}
            </p>
            <div className="grid grid-cols-2 gap-3 text-xs">
              {activeRef.metrics.map((m) => (
                <div
                  key={m.k}
                  className="rounded-2xl bg-[#F5F5F7] border border-black/[0.06] p-3"
                >
                  <div className="text-[10px] font-mono uppercase text-[#86868B] mb-1">
                    {m.k}
                  </div>
                  <div className="text-sm font-semibold text-[#1D1D1F]">
                    {m.v}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
