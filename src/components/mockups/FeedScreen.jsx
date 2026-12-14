import { Search, Heart } from "lucide-react";
import PhoneFrame from "./PhoneFrame.jsx";

const items = [
  { name: "Cotton Gamcha", price: "₹30", tone: "from-brand-200 to-brand-400" },
  { name: "Lungi", price: "₹80", tone: "from-sky-200 to-indigo-400" },
  { name: "Silk saree", price: "₹1050", tone: "from-rose-200 to-pink-400" },
  { name: "Dress", price: "₹99", tone: "from-emerald-200 to-teal-400" },
];

// Illustration only: sample names and prices, not real listings.
export default function FeedScreen({ className = "" }) {
  return (
    <PhoneFrame className={className} label="ClothMarket feed screen illustration">
      <div className="px-3 pb-3 pt-9">
        <p className="font-display text-base font-extrabold text-ink-800">
          Cloth<span className="text-brand-500">Market</span>
        </p>
        <div className="mt-2.5 flex items-center gap-2 rounded-xl bg-ink-100 px-3 py-2 text-[11px] text-ink-500">
          <Search size={13} aria-hidden="true" /> Search clothes or people
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          {items.map((item) => (
            <div key={item.name} className="overflow-hidden rounded-xl border border-ink-100 bg-white">
              <div className={`relative h-24 bg-gradient-to-br ${item.tone}`}>
                <span className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-white/90 text-brand-600">
                  <Heart size={11} aria-hidden="true" />
                </span>
              </div>
              <div className="px-2 py-1.5">
                <p className="truncate text-[10px] font-semibold text-ink-700">{item.name}</p>
                <p className="text-[11px] font-bold text-brand-600">{item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PhoneFrame>
  );
}
