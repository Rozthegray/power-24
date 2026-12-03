"use client";

import { useEffect, useState } from "react";
import {
  LiveKitRoom,
  RoomAudioRenderer,
  useConnectionState,
  useLocalParticipant,
} from "@livekit/components-react";
import { ConnectionState } from "livekit-client";

interface VoiceAgentModalProps {
  isOpen: boolean;
  onClose: () => void;
  niche: "solar" | "generators" | "realestate";
  brandName: string;
}

function ActiveCallControls({
  brandName,
  onEndCall,
}: {
  brandName: string;
  onEndCall: () => void;
}) {
  const connectionState = useConnectionState();
  const { isMicrophoneEnabled, localParticipant } = useLocalParticipant();

  const toggleMic = async () => {
    await localParticipant.setMicrophoneEnabled(!isMicrophoneEnabled);
  };

  const isConnected = connectionState === ConnectionState.Connected;

  return (
    <div className="space-y-6 text-center py-4">
      <div className="inline-flex items-center gap-2 px-3 py-1 border border-emerald-700 text-emerald-700 text-xs font-mono uppercase tracking-wider rounded-sm">
        <span
          className={`w-2 h-2 rounded-full ${
            isConnected ? "bg-emerald-500 animate-pulse" : "bg-amber-500"
          }`}
        />
        {isConnected ? "AI Agent Live — Speak Now" : "Connecting to Agent..."}
      </div>

      <div>
        <h4 className="text-lg font-bold text-slate-900">{brandName} 24/7 AI</h4>
        <p className="text-xs text-slate-500 mt-1">
          Ask about pricing, specifications, delivery, or book an inspection.
        </p>
      </div>

      <div className="flex items-center justify-center gap-3 pt-2">
        <button
          type="button"
          onClick={toggleMic}
          className="px-5 py-2.5 border border-slate-900 text-slate-900 hover:bg-slate-100 text-xs font-bold uppercase tracking-wider rounded-sm transition"
        >
          {isMicrophoneEnabled ? "Mute Mic" : "Unmute Mic"}
        </button>

        <button
          type="button"
          onClick={onEndCall}
          className="px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white text-xs font-bold uppercase tracking-wider rounded-sm transition"
        >
          End Call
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
}: VoiceAgentModalProps) {
  const [token, setToken] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setToken(null);
      setError(null);
      return;
    }

    let cancelled = false;

    async function fetchToken() {
      try {
        const res = await fetch("/api/livekit-token", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ niche }),
        });

        if (!res.ok) throw new Error("Failed to get LiveKit token");
        const data = await res.json();
        if (!cancelled) setToken(data.token);
      } catch {
        if (!cancelled) setError("Could not connect to 24/7 AI Agent. Try again.");
      }
    }

    fetchToken();
    return () => {
      cancelled = true;
    };
  }, [isOpen, niche]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
      />
      <div className="relative bg-white border border-slate-900 max-w-md w-full p-6 rounded-sm shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-4">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-slate-600">
            Live Voice Desk
          </span>
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-mono text-slate-500 hover:text-slate-900"
          >
            [CLOSE]
          </button>
        </div>

        {error && (
          <div className="p-4 border border-red-300 bg-red-50 text-red-800 text-xs font-medium rounded-sm">
            {error}
          </div>
        )}

        {!error && !token && (
          <div className="py-10 text-center text-xs font-mono uppercase tracking-wider text-slate-500">
            Initializing 24/7 {niche} agent...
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
            <ActiveCallControls brandName={brandName} onEndCall={onClose} />
          </LiveKitRoom>
        )}
      </div>
    </div>
  );
}
