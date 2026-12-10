"use client";

import { useEffect, useRef, useState } from "react";
import {
  LiveKitRoom,
  RoomAudioRenderer,
  useConnectionState,
  useLocalParticipant,
  useRoomContext,
} from "@livekit/components-react";
import { ConnectionState } from "livekit-client";
import type { NicheKnowledgeConfig } from "@/lib/niche-knowledge";

interface VoiceAgentModalProps {
  isOpen: boolean;
  onClose: () => void;
  niche: "solar" | "generators" | "realestate";
  brandName: string;
  productContext?: string;
}

const WELCOME_MESSAGES: Record<
  VoiceAgentModalProps["niche"],
  { role: string; greeting: string; initials: string }
> = {
  solar: {
    role: "AI Solar Sales Engineer",
    greeting:
      "Hello! Welcome to SunGrid NG. Tell me the appliances you want to power and your city, and I'll recommend the best solar setup and help you complete your order.",
    initials: "SG",
  },
  generators: {
    role: "AI Industrial Power Engineer",
    greeting:
      "Welcome to NaijaPower.NG. Let me know the kVA capacity you need and your delivery state — I'll quote our load-tested Perkins/FG Wilson units and prepare your order.",
    initials: "NP",
  },
  realestate: {
    role: "AI Senior Acquisition Advisor",
    greeting:
      "Welcome to Havenly Nigeria. Share your preferred location and budget — I'll walk you through our verified C of O properties and book your inspection.",
    initials: "HN",
  },
};

function WhatsAppCallScreen({
  brandName,
  niche,
  nicheConfig,
  productContext,
  onEndCall,
}: {
  brandName: string;
  niche: VoiceAgentModalProps["niche"];
  nicheConfig: NicheKnowledgeConfig | null;
  productContext?: string;
  onEndCall: () => void;
}) {
  const room = useRoomContext();
  const connectionState = useConnectionState();
  const { isMicrophoneEnabled, localParticipant } = useLocalParticipant();
  const [seconds, setSeconds] = useState(0);
  const [micError, setMicError] = useState(false);
  const sentContextRef = useRef(false);

  const isConnected = connectionState === ConnectionState.Connected;
  const info = WELCOME_MESSAGES[niche];

  useEffect(() => {
    if (!isConnected) return;
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [isConnected]);

  useEffect(() => {
    if (!isConnected || sentContextRef.current || !nicheConfig) return;
    sentContextRef.current = true;
    const payload = JSON.stringify({
      type: "niche_context",
      niche: nicheConfig.niche,
      brandName: nicheConfig.brandName,
      greeting: nicheConfig.greeting,
      systemPrompt: nicheConfig.systemPrompt,
      knowledgeBase: nicheConfig.knowledgeBase,
      productContext: productContext || null,
    });
    try {
      room.localParticipant.publishData(new TextEncoder().encode(payload), {
        reliable: true,
        topic: "niche-context",
      });
    } catch {
      // Ignore if data channel is unavailable
    }
  }, [isConnected, nicheConfig, productContext, room]);

  const formatTimer = (secs: number) => {
    const mins = Math.floor(secs / 60).toString().padStart(2, "0");
    const rem = (secs % 60).toString().padStart(2, "0");
    return `${mins}:${rem}`;
  };

  const toggleMic = async () => {
    try {
      setMicError(false);
      await localParticipant.setMicrophoneEnabled(!isMicrophoneEnabled);
    } catch {
      setMicError(true);
    }
  };

  return (
    <div className="bg-[#0B141A] text-white rounded-sm overflow-hidden flex flex-col justify-between min-h-[460px] p-6 relative">
      <div className="text-center space-y-1">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-emerald-400">
          <span
            className={`w-2 h-2 rounded-full ${
              isConnected ? "bg-emerald-400 animate-pulse" : "bg-amber-400"
            }`}
          />
          <span>{isConnected ? "End-to-End Encrypted AI Call" : "Calling..."}</span>
        </div>
        <h3 className="text-xl font-bold tracking-tight pt-1">{brandName}</h3>
        <p className="text-xs text-slate-400">{info.role}</p>
        <p className="font-mono text-sm text-emerald-300 pt-1">
          {isConnected ? formatTimer(seconds) : "Ringing..."}
        </p>
      </div>

      <div className="flex flex-col items-center justify-center my-6">
        <div className="relative flex items-center justify-center">
          {isConnected && (
            <>
              <span className="absolute w-28 h-28 rounded-full border border-emerald-500/40 animate-ping" />
              <span className="absolute w-24 h-24 rounded-full bg-emerald-500/15" />
            </>
          )}
          <div className="relative w-20 h-20 rounded-full bg-emerald-700 border-2 border-emerald-400 flex items-center justify-center shadow-lg">
            <span className="text-2xl font-extrabold tracking-tight text-white">
              {info.initials}
            </span>
          </div>
        </div>

        <div className="mt-6 bg-white/5 border border-white/10 rounded-sm p-3.5 text-center max-w-xs">
          <p className="text-xs text-slate-200 leading-relaxed">
            &ldquo;{info.greeting}&rdquo;
          </p>
        </div>

        {micError && (
          <p className="mt-3 text-[11px] text-amber-300 text-center">
            Microphone blocked by browser. Tap the lock icon in your address bar to allow Mic access.
          </p>
        )}
      </div>

      <div className="flex items-center justify-center gap-6 pt-2">
        <button
          type="button"
          onClick={toggleMic}
          className={`flex flex-col items-center gap-1.5 px-5 py-3 rounded-full text-xs font-semibold transition ${
            isMicrophoneEnabled
              ? "bg-white/10 hover:bg-white/20 text-white"
              : "bg-amber-500 text-slate-950"
          }`}
        >
          <span>{isMicrophoneEnabled ? "Mute" : "Unmute"}</span>
        </button>

        <button
          type="button"
          onClick={onEndCall}
          className="flex flex-col items-center gap-1.5 px-6 py-3 rounded-full bg-red-600 hover:bg-red-700 text-white text-xs font-bold tracking-wide transition shadow-lg"
        >
          <span>End Call</span>
        </button>
      </div>
    </div>
  );
}

export default function VoiceAgentModal({
  isOpen,
  onClose,
  niche,
  brandName,
  productContext,
}: VoiceAgentModalProps) {
  const [token, setToken] = useState<string | null>(null);
  const [nicheConfig, setNicheConfig] = useState<NicheKnowledgeConfig | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setToken(null);
      setNicheConfig(null);
      setError(null);
      return;
    }

    let cancelled = false;

    async function fetchToken() {
      try {
        const res = await fetch("/api/livekit-token", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ niche, brandName, productContext }),
        });

        if (!res.ok) throw new Error("Failed to get LiveKit token");
        const data = await res.json();
        if (!cancelled) {
          setToken(data.token);
          setNicheConfig(data.nicheConfig || null);
        }
      } catch {
        if (!cancelled)
          setError("Could not connect to 24/7 AI Agent. Try again.");
      }
    }

    fetchToken();
    return () => {
      cancelled = true;
    };
  }, [isOpen, niche, brandName, productContext]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/75 backdrop-blur-sm"
      />
      <div className="relative max-w-sm w-full rounded-sm shadow-2xl overflow-hidden border border-white/15 bg-[#0B141A]">
        {error && (
          <div className="p-6 text-center space-y-4">
            <p className="text-xs text-red-400">{error}</p>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-white/10 text-white text-xs rounded-sm"
            >
              Close
            </button>
          </div>
        )}

        {!error && !token && (
          <div className="py-20 text-center space-y-3 text-white">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-700/40 border border-emerald-500 animate-pulse flex items-center justify-center font-bold text-lg">
              {WELCOME_MESSAGES[niche].initials}
            </div>
            <p className="text-xs font-mono uppercase tracking-widest text-emerald-400">
              Connecting to {brandName}...
            </p>
          </div>
        )}

        {token && (
          <LiveKitRoom
            serverUrl={process.env.NEXT_PUBLIC_LIVEKIT_URL}
            token={token}
            connect={true}
            audio={true}
            video={false}
            onDisconnected={onClose}
          >
            <RoomAudioRenderer />
            <WhatsAppCallScreen
              brandName={brandName}
              niche={niche}
              nicheConfig={nicheConfig}
              productContext={productContext}
              onEndCall={onClose}
            />
          </LiveKitRoom>
        )}
      </div>
    </div>
  );
}
