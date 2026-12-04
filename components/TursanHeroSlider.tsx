"use client";

import { useEffect, useState } from "react";

export interface HeroSlideItem {
  id: string;
  tag: string;
  headline: string;
  highlight: string;
  subtitle: string;
  telemetry: string;
  image: string;
  specs: { label: string; value: string }[];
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

  const isSolar = theme === "solar";

  const goTo = (idx: number) => {
    const len = slides.length;
    setActiveIdx(((idx % len) + len) % len);
    setProgress(0);
  };

  useEffect(() => {
    if (!playing) return;
    const stepMs = 100;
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
  }, [playing, slides.length]);

  const slide = slides[activeIdx];

  return (
    <section
      className="relative border-b border-black/10 overflow-hidden"
      style={{
        background: isSolar
          ? "radial-gradient(circle at 72% 45%, #FFFBEB 0%, #FFFFFF 55%, #FEF9C3 100%)"
          : "radial-gradient(circle at 72% 45%, #FEF2F2 0%, #FFFFFF 55%, #FEE2E2 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-semibold border ${
                isSolar
                  ? "bg-amber-100/80 text-amber-900 border-amber-300"
                  : "bg-red-100/80 text-red-800 border-red-300"
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full animate-pulse ${
                  isSolar ? "bg-amber-500" : "bg-red-600"
                }`}
              />
              {slide.tag}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.04] text-neutral-950">
              {slide.headline}{" "}
              <span className={isSolar ? "text-amber-500" : "text-red-600"}>
                {slide.highlight}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-neutral-600 leading-relaxed max-w-xl">
              {slide.subtitle}
            </p>

            <div className="grid grid-cols-2 gap-3 max-w-md pt-1">
              {slide.specs.map((sp) => (
                <div
                  key={sp.label}
                  className="bg-white/85 backdrop-blur-md border border-black/10 rounded-2xl p-3 shadow-2xs"
                >
                  <div className="text-[10px] font-mono uppercase tracking-wider text-neutral-500">
                    {sp.label}
                  </div>
                  <div className="text-sm font-bold text-neutral-950 mt-0.5">
                    {sp.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={onPrimaryAction}
                className={`px-6 py-3 rounded-full text-sm font-bold transition shadow-xs ${
                  isSolar
                    ? "bg-amber-400 hover:bg-amber-500 text-neutral-950"
                    : "bg-red-600 hover:bg-red-700 text-white"
                }`}
              >
                {primaryLabel}
              </button>
              <button
                type="button"
                onClick={onAgentAction}
                className={`px-6 py-3 rounded-full text-sm font-semibold border bg-white/85 transition ${
                  isSolar
                    ? "border-amber-500 text-amber-900 hover:bg-amber-50"
                    : "border-red-600 text-red-700 hover:bg-red-50"
                }`}
              >
                Call 24/7 AI Agent
              </button>
            </div>

            <div className="flex items-center gap-3 pt-3">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause slider" : "Play slider"}
                className="w-8 h-8 rounded-full bg-white border border-black/15 flex items-center justify-center text-xs font-bold text-neutral-800 hover:bg-neutral-100"
              >
                {playing ? "❚❚" : "▶"}
              </button>

              <button
                type="button"
                onClick={() => goTo(activeIdx - 1)}
                className="px-2.5 py-1 rounded-full bg-white border border-black/15 text-xs font-semibold hover:bg-neutral-100"
              >
                ‹
              </button>

              <div className="flex items-center gap-2">
                {slides.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Slide ${i + 1}`}
                    onClick={() => goTo(i)}
                    className={`relative h-2 rounded-full overflow-hidden bg-black/15 transition-all ${
                      i === activeIdx ? "w-10" : "w-2.5"
                    }`}
                  >
                    {i === activeIdx && (
                      <span
                        className={`block h-full ${
                          isSolar ? "bg-amber-500" : "bg-red-600"
                        }`}
                        style={{ width: `${progress}%` }}
                      />
                    )}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => goTo(activeIdx + 1)}
                className="px-2.5 py-1 rounded-full bg-white border border-black/15 text-xs font-semibold hover:bg-neutral-100"
              >
                ›
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative flex items-center justify-center">
            <div
              className={`absolute -inset-4 rounded-full blur-3xl pointer-events-none ${
                isSolar ? "bg-amber-300/25" : "bg-red-400/20"
              }`}
            />
            <div className="relative w-full max-w-xl rounded-3xl overflow-hidden bg-white border border-black/10 shadow-sm aspect-[4/3]">
              <img
                src={slide.image}
                alt={`${slide.headline} ${slide.highlight}`}
                className="w-full h-full object-cover transition-all duration-500"
              />
              <div className="absolute bottom-3 left-3 right-3 sm:right-auto bg-white/90 backdrop-blur-md border border-black/10 rounded-2xl px-4 py-2.5 flex items-center gap-3 shadow-xs">
                <span
                  className={`w-2.5 h-2.5 rounded-full animate-pulse ${
                    isSolar ? "bg-amber-500" : "bg-red-600"
                  }`}
                />
                <div className="text-xs">
                  <div
                    className={`font-mono text-[10px] uppercase tracking-wider font-bold ${
                      isSolar ? "text-amber-800" : "text-red-700"
                    }`}
                  >
                    System Spec Readout
                  </div>
                  <div className="font-medium text-neutral-900">
                    {slide.telemetry}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
