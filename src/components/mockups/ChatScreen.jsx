import { Check, CheckCheck, Mic, Phone, Video } from "lucide-react";
import PhoneFrame from "./PhoneFrame.jsx";

function Bubble({ mine = false, children, status }) {
  return (
    <div className={`flex ${mine ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[78%] rounded-2xl px-3 py-2 text-[11px] leading-snug ${
          mine ? "rounded-br-sm bg-brand-500 text-white" : "rounded-bl-sm bg-ink-100 text-ink-700"
        }`}
      >
        {children}
        {status && <span className="ml-1.5 inline-flex align-middle">{status}</span>}
      </div>
    </div>
  );
}

// Illustration only: sample conversation.
export default function ChatScreen({ className = "" }) {
  return (
    <PhoneFrame className={className} label="ClothMarket chat screen illustration">
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-ink-100 px-3 pb-2.5 pt-9">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink-700 text-xs font-bold text-white">
              S
            </span>
            <div>
              <p className="text-xs font-bold text-ink-800">Seller</p>
              <p className="text-[9px] text-emerald-600">online</p>
            </div>
          </div>
          <div className="flex gap-2 text-ink-600">
            <Phone size={15} aria-hidden="true" />
            <Video size={15} aria-hidden="true" />
          </div>
        </div>

        <div className="flex-1 space-y-2.5 bg-ink-50 px-3 py-3">
          <Bubble>Is the blue lungi still available?</Bubble>
          <Bubble mine status={<CheckCheck size={12} className="text-sky-200" aria-hidden="true" />}>
            Yes! are u interested.
          </Bubble>
          <Bubble>Can we do a quick video call to see the fabric?</Bubble>
          <Bubble mine status={<CheckCheck size={12} className="text-white/70" aria-hidden="true" />}>
            Sure, calling now.
          </Bubble>
          <Bubble mine status={<Check size={12} className="text-white/70" aria-hidden="true" />}>
            Sending a few more photos too.
          </Bubble>
        </div>

        <div className="flex items-center gap-2 border-t border-ink-100 bg-white px-3 py-2.5">
          <div className="flex-1 rounded-full bg-ink-100 px-3 py-2 text-[10px] text-ink-400">Message</div>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-500 text-white">
            <Mic size={14} aria-hidden="true" />
          </span>
        </div>
      </div>
    </PhoneFrame>
  );
}
