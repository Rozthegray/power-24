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
  const accentBadge = isSolar
    ? "text-amber-800 bg-amber-500/10 border-amber-500/25"
    : "text-red-700 bg-red-500/10 border-red-500/25";
  const accentBorder = isSolar ? "border-amber-500" : "border-red-600";
  const accentDot = isSolar ? "bg-amber-500" : "bg-red-600";
  const accentBar = isSolar ? "bg-amber-500" : "bg-red-600";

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
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 14;
    setParallax({ x: nx, y: ny });
  };

  const slide = slides[activeIdx];

  const renderRefPills = () => (
    <div className="flex flex-wrap gap-2.5">
      {slide.refs.map((ref) => (
        <button
          key={ref.code}
          type="button"
          onClick={() => setActiveRef(ref)}
          className="group bg-white/75 backdrop-blur-xl hover:bg-white border border-black/10 hover:border-black/25 rounded-full px-3.5 py-2 flex items-center gap-2 text-xs shadow-2xs transition-all hover:scale-[1.02]"
        >
          <span className={`font-mono text-[10px] font-bold ${accentText}`}>
            [{ref.code}]
          </span>
          <span className="text-[#1D1D1F] font-medium">{ref.label}</span>
          <span className="text-[#6E6E73] group-hover:text-[#1D1D1F] transition-colors">
            →
          </span>
        </button>
      ))}
    </div>
  );

  const renderSlideCopy = () => {
    if (slide.layout === "capacity") {
      return (
        <div className="space-y-5">
          <div
            className={`text-6xl sm:text-7xl lg:text-8xl font-black tracking-[-0.05em] leading-none ${accentText}`}
          >
            {slide.statValue || slide.highlight}
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1D1D1F] leading-tight">
            {slide.headline}{" "}
            <span className="text-[#6E6E73] font-medium">{slide.highlight}</span>
          </h1>
          <div className="bg-white/75 backdrop-blur-xl border border-black/10 rounded-2xl px-4 py-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs font-mono text-[#1D1D1F] max-w-md shadow-2xs">
            <span>
              <strong className={accentText}>{slide.tag}</strong>
            </span>
            <span className="hidden sm:inline text-black/15">|</span>
            <span className="text-[#6E6E73]">{slide.subtitle}</span>
          </div>
          {renderRefPills()}
        </div>
      );
    }

    if (slide.layout === "callout") {
      return (
        <div className="space-y-5">
          <div className={`border-l-4 ${accentBorder} pl-5`}>
            <div
              className={`text-xs font-mono uppercase tracking-widest font-semibold mb-1 ${accentText}`}
            >
              {slide.tag}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#1D1D1F] leading-tight">
              {slide.headline}
              <br />
              <span className={accentText}>{slide.highlight}</span>
            </h1>
          </div>
          <div className="grid grid-cols-2 gap-3 max-w-md">
            {(slide.gridSpecs || []).map((g) => (
              <div
                key={g.label}
                className="bg-white/75 backdrop-blur-xl border border-black/10 rounded-2xl p-3.5 shadow-2xs"
              >
                <div className="text-[11px] font-mono text-[#6E6E73] uppercase">
                  {g.label}
                </div>
                <div
                  className={`text-lg font-bold mt-0.5 ${
                    g.accent ? accentText : "text-[#1D1D1F]"
                  }`}
                >
                  {g.value}
                </div>
              </div>
            ))}
          </div>
          {renderRefPills()}
        </div>
      );
    }

    if (slide.layout === "metrics") {
      return (
        <div className="space-y-5">
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full border text-xs font-semibold ${accentBadge}`}
          >
            <span className={`w-2 h-2 rounded-full animate-pulse ${accentDot}`} />
            {slide.tag}
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.05] text-[#1D1D1F]">
            <span className="font-light">{slide.headline}</span>{" "}
            <span className={`font-extrabold ${accentText}`}>{slide.highlight}</span>
          </h1>
          <div className="grid grid-cols-3 gap-3 max-w-lg border-y border-black/10 py-4">
            {(slide.gridSpecs || []).map((m) => (
              <div key={m.label}>
                <div
                  className={`text-xl sm:text-2xl font-bold ${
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
          {renderRefPills()}
        </div>
      );
    }

    return (
      <div className="space-y-5">
        <div
          className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full border text-[11px] font-mono tracking-widest font-semibold shadow-2xs ${accentBadge}`}
        >
          <span className={`w-1.5 h-1.5 rounded-full ${accentDot}`} />
          {slide.tag}
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.035em] leading-[1.04] text-[#1D1D1F]">
          {slide.headline}
          <br />
          <span className={accentText}>{slide.highlight}</span>
        </h1>
        <p className="text-base sm:text-lg text-[#6E6E73] leading-relaxed max-w-xl">
          {slide.subtitle}
        </p>
        {renderRefPills()}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={onPrimaryAction}
            className={`px-6 py-3 rounded-full text-sm font-semibold transition shadow-sm ${
              isSolar
                ? "bg-amber-400 hover:bg-amber-500 text-[#1D1D1F]"
                : "bg-red-600 hover:bg-red-700 text-white"
            }`}
          >
            {primaryLabel}
          </button>
          <button
            type="button"
            onClick={onAgentAction}
            className="px-6 py-3 rounded-full bg-white/80 hover:bg-white border border-black/10 text-[#1D1D1F] text-sm font-medium transition"
          >
            Call 24/7 AI Agent
          </button>
        </div>
      </div>
    );
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden border-b border-black/10"
      style={{
        background:
          "radial-gradient(circle at 68% 45%, #FFFFFF 0%, #F5F5F7 55%, #EBEBEF 100%)",
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 transition-all duration-1000 ease-out"
        style={{ background: slide.glow }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-8 pt-10 pb-20 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          <div className="lg:col-span-6 min-h-[340px] flex flex-col justify-center">
            {renderSlideCopy()}
          </div>

          <div className="lg:col-span-6 relative flex items-center justify-center">
            <div
              className="relative w-full max-w-lg lg:max-w-xl transition-transform duration-300 ease-out"
              style={{
                transform: `translate3d(${parallax.x}px, ${parallax.y}px, 0)`,
              }}
            >
              <div
                className={`absolute -inset-6 rounded-full blur-3xl pointer-events-none ${
                  isSolar ? "bg-amber-400/15" : "bg-red-500/15"
                }`}
              />

              <div className="relative flex items-center justify-center">
                <img
                  src={slide.image}
                  alt={`${slide.headline} ${slide.highlight}`}
                  style={{
                    transform: slide.imgTransform,
                    mixBlendMode: "multiply",
                    maskImage:
                      "radial-gradient(ellipse 92% 92% at 50% 50%, #000 72%, transparent 100%)",
                    WebkitMaskImage:
                      "radial-gradient(ellipse 92% 92% at 50% 50%, #000 72%, transparent 100%)",
                  }}
                  className="w-full max-h-[420px] object-contain select-none transition-transform duration-700 ease-out"
                />

                <div className="absolute bottom-2 left-2 right-2 sm:left-6 sm:right-auto bg-white/80 backdrop-blur-xl border border-black/10 rounded-2xl px-4 py-2.5 flex items-center gap-3 shadow-sm">
                  <span
                    className={`w-2.5 h-2.5 rounded-full animate-pulse ${accentDot}`}
                  />
                  <div className="text-xs">
                    <div
                      className={`font-mono text-[10px] uppercase tracking-wider font-semibold ${accentText}`}
                    >
                      System Telemetry
                    </div>
                    <div className="font-medium text-[#1D1D1F]">
                      {slide.telemetry}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Pill Slider Bar */}
        <div className="mt-10 flex justify-center">
          <div className="bg-white/85 backdrop-blur-2xl border border-black/10 rounded-full px-3 py-2 flex items-center gap-3 shadow-md">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause autoplay" : "Play autoplay"}
              className="w-8 h-8 rounded-full bg-black/5 hover:bg-black/10 text-[#1D1D1F] flex items-center justify-center text-xs font-bold transition"
            >
              {playing ? "❚❚" : "▶"}
            </button>

            <button
              type="button"
              onClick={() => goTo(activeIdx - 1)}
              aria-label="Previous slide"
              className="w-7 h-7 rounded-full hover:bg-black/5 text-[#1D1D1F] text-sm font-bold flex items-center justify-center"
            >
              ‹
            </button>

            <div className="flex items-center gap-2 pr-1">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Slide ${idx + 1}`}
                  onClick={() => goTo(idx)}
                  className={`relative h-2 rounded-full overflow-hidden bg-black/15 transition-all duration-300 ${
                    idx === activeIdx ? "w-10" : "w-2.5 hover:bg-black/25"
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
              className="w-7 h-7 rounded-full hover:bg-black/5 text-[#1D1D1F] text-sm font-bold flex items-center justify-center"
            >
              ›
            </button>
          </div>
        </div>
      </div>

      {/* Spec Reference Modal */}
      {activeRef && (
        <div
          onClick={() => setActiveRef(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white/95 backdrop-blur-xl rounded-3xl max-w-md w-full p-6 sm:p-7 border border-black/10 shadow-2xl"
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
                className="w-8 h-8 rounded-full bg-black/5 hover:bg-black/10 flex items-center justify-center text-xs font-bold text-[#1D1D1F]"
              >
                ✕
              </button>
            </div>
            <h3 className="text-xl font-semibold tracking-tight text-[#1D1D1F] mb-2">
              {activeRef.title}
            </h3>
            <p className="text-sm text-[#6E6E73] leading-relaxed mb-5">
              {activeRef.desc}
            </p>
            <div className="grid grid-cols-2 gap-3 text-xs">
              {activeRef.metrics.map((m) => (
                <div
                  key={m.k}
                  className="rounded-2xl bg-black/[0.03] border border-black/10 p-3"
                >
                  <div className="text-[10px] font-mono uppercase text-[#6E6E73] mb-1">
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
