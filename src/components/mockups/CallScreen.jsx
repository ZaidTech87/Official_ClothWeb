import { Mic, Video, SwitchCamera, PhoneOff } from "lucide-react";
import PhoneFrame from "./PhoneFrame.jsx";

const controls = [
  { icon: Mic, label: "Mute" },
  { icon: Video, label: "Camera" },
  { icon: SwitchCamera, label: "Flip" },
];

// Illustration only.
export default function CallScreen({ className = "" }) {
  return (
    <PhoneFrame className={className} label="ClothMarket video call screen illustration">
      <div className="relative flex h-full flex-col items-center bg-gradient-to-b from-ink-700 via-ink-800 to-ink-900 px-4 pt-14 text-white">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/60">Video call</p>

        <div className="relative mt-10 flex h-28 w-28 items-center justify-center">
          <span className="absolute inset-0 animate-ring rounded-full border border-brand-400/60" />
          <span
            className="absolute inset-0 animate-ring rounded-full border border-brand-400/40"
            style={{ animationDelay: "1.1s" }}
          />
          <span className="relative flex h-24 w-24 items-center justify-center rounded-full border-[3px] border-brand-500 bg-ink-600 font-display text-4xl font-extrabold">
            S
          </span>
        </div>

        <p className="mt-6 font-display text-xl font-bold !text-white">Seller</p>
        <p className="mt-1 text-xs text-white/60">Connected</p>

        <div className="absolute bottom-7 left-0 right-0 flex items-end justify-center gap-3">
          {controls.map(({ icon: Icon, label }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15">
                <Icon size={18} aria-hidden="true" />
              </span>
              <span className="text-[9px] text-white/60">{label}</span>
            </div>
          ))}
          <div className="flex flex-col items-center gap-1">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-red-500">
              <PhoneOff size={18} aria-hidden="true" />
            </span>
            <span className="text-[9px] text-white/60">End</span>
          </div>
        </div>
      </div>
    </PhoneFrame>
  );
}
