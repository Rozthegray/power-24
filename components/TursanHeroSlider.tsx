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

  const isSolar = theme === "solar";
  const accentText = isSolar ? "text-amber-600" : "text-red-600";
  const accentGradient = isSolar
    ? "from-amber-500 via-orange-500 to-amber-600"
    : "from-red-600 via-rose-600 to-red-700";
  const accentBadge = isSolar
    ? "text-amber-900 bg-amber-500/10 border-amber-500/25"
    : "text-red-800 bg-red-500/10 border-red-500/20";
  const accentBorder = isSolar ? "border-amber-500" : "border-red-600";
  const accentDot = isSolar ? "bg-amber-500" : "bg-red-600";
  const accentBar = isSolar ? "bg-amber-500" : "bg-red-600";
  const primaryBtn = isSolar
    ? "bg-[#111827] hover:bg-black text-white"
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

  const slide = slides[activeIdx];

  const renderRefChips = () => (
    <div className="flex flex-wrap items-center gap-2">
      {slide.refs.map((ref) => (
        <button
          key={ref.code}
          type="button"
          onClick={() => setActiveRef(ref)}
          className="group h-8 bg-white hover:bg-[#F5F5F7] border border-black/10 hover:border-black/25 rounded-full px-3.5 inline-flex items-center gap-2 text-xs transition-colors"
        >
          <span className={`font-mono text-[10px] font-semibold ${accentText}`}>
            {ref.code}
          </span>
          <span className="text-[#1D1D1F] font-medium">{ref.label}</span>
          <span className="text-[#86868B] group-hover:text-[#1D1D1F]">+</span>
        </button>
      ))}
    </div>
  );

  const renderCtaRow = () => (
    <div className="flex flex-wrap items-center gap-3 pt-1">
      <button
        type="button"
        onClick={onPrimaryAction}
        className={`h-11 px-6 rounded-full text-sm font-semibold tracking-tight inline-flex items-center justify-center transition shadow-xs ${primaryBtn}`}
      >
        {primaryLabel}
      </button>
      <button
        type="button"
        onClick={onAgentAction}
        className="h-11 px-5 rounded-full bg-white hover:bg-[#F5F5F7] border border-black/15 text-[#1D1D1F] text-sm font-semibold tracking-tight inline-flex items-center justify-center gap-2 transition"
      >
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        Ask 24/7 AI Engineer
      </button>
    </div>
  );

  const renderSlideCopy = () => {
    if (slide.layout === "capacity") {
      return (
        <div className="flex flex-col items-start text-left space-y-4">
          <div
            className={`text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-[-0.04em] leading-none bg-gradient-to-r ${accentGradient} bg-clip-text text-transparent`}
          >
            {slide.statValue || slide.highlight}
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#1D1D1F] leading-[1.08]">
            {slide.headline}{" "}
            <span className="text-[#6E6E73] font-semibold">{slide.highlight}</span>
          </h1>
          <p className="text-sm sm:text-base text-[#6E6E73] leading-relaxed max-w-lg">
            {slide.subtitle}
          </p>
          {renderRefChips()}
          {renderCtaRow()}
        </div>
      );
    }

    if (slide.layout === "callout") {
      return (
        <div className="flex flex-col items-start text-left space-y-4">
          <div className={`border-l-4 ${accentBorder} pl-4`}>
            <div
              className={`text-[11px] font-mono uppercase tracking-[0.18em] font-semibold mb-1 ${accentText}`}
            >
              {slide.tag}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.03em] text-[#1D1D1F] leading-[1.08]">
              {slide.headline}
              <br />
              <span className={`bg-gradient-to-r ${accentGradient} bg-clip-text text-transparent`}>
                {slide.highlight}
              </span>
            </h1>
          </div>
          <div className="grid grid-cols-2 gap-3 w-full max-w-md">
            {(slide.gridSpecs || []).map((g) => (
              <div
                key={g.label}
                className="bg-white border border-black/[0.08] rounded-2xl p-3.5"
              >
                <div className="text-[10px] font-mono font-semibold text-[#86868B] uppercase tracking-wider">
                  {g.label}
                </div>
                <div
                  className={`text-base sm:text-lg font-bold tracking-tight mt-0.5 ${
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
        <div className="flex flex-col items-start text-left space-y-4">
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full border text-[11px] font-semibold uppercase tracking-wider ${accentBadge}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${accentDot}`} />
            {slide.tag}
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl tracking-[-0.035em] leading-[1.08] text-[#1D1D1F]">
            <span className="font-semibold">{slide.headline}</span>{" "}
            <span className={`font-extrabold bg-gradient-to-r ${accentGradient} bg-clip-text text-transparent`}>
              {slide.highlight}
            </span>
          </h1>
          <div className="grid grid-cols-3 gap-4 w-full max-w-lg border-y border-black/10 py-3.5">
            {(slide.gridSpecs || []).map((m) => (
              <div key={m.label}>
                <div
                  className={`text-xl sm:text-2xl font-bold tracking-tight ${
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
      <div className="flex flex-col items-start text-left space-y-4">
        <div
          className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full border text-[11px] font-mono tracking-[0.14em] font-semibold ${accentBadge}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${accentDot}`} />
          {slide.tag}
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.035em] leading-[1.06] text-[#1D1D1F]">
          {slide.headline}
          <br />
          <span className={`bg-gradient-to-r ${accentGradient} bg-clip-text text-transparent`}>
            {slide.highlight}
          </span>
        </h1>
        <p className="text-sm sm:text-base text-[#6E6E73] leading-relaxed max-w-lg">
          {slide.subtitle}
        </p>
        {renderRefChips()}
        {renderCtaRow()}
      </div>
    );
  };

  return (
    <section className="relative overflow-hidden bg-[#FBFBFD] border-b border-black/[0.08] min-h-[100vh] lg:h-[100vh] flex flex-col justify-between">
      {/* Ambient Studio Glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-65 transition-all duration-1000 ease-out"
        style={{ background: slide.glow }}
      />

      {/* Centered Hero Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex items-center py-6 lg:py-8">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Aligned Editorial Copy */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            {renderSlideCopy()}
          </div>

          {/* Right Column: Uniform Full-Bleed Product Box */}
          <div className="lg:col-span-6 w-full">
            <div className="bg-white rounded-3xl border border-black/[0.08] p-3 sm:p-4 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.09)]">
              <div className="relative w-full h-[280px] sm:h-[360px] lg:h-[420px] rounded-2xl overflow-hidden bg-[#F5F5F7]">
                <img
                  src={slide.image}
                  alt={`${slide.headline} ${slide.highlight}`}
                  className="w-full h-full object-cover object-center select-none transition-transform duration-700 ease-out"
                />
              </div>

              <div className="mt-3 px-2 pt-2.5 pb-1 border-t border-black/[0.06] flex items-center justify-between gap-4">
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
      </div>

      {/* Bottom Slider Controls */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-5 flex justify-center">
        <div className="bg-white/95 backdrop-blur-xl border border-black/[0.08] rounded-full px-3 py-1.5 flex items-center gap-2.5 shadow-sm">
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
