export default function Logo({ light = false, className = "" }) {
  return (
    <a href="#top" className={`flex items-center gap-2.5 ${className}`} aria-label="ClothMarket home">
      <img
        src="/logo-mark.png"
        alt=""
        width="36"
        height="36"
        className="h-9 w-9 rounded-xl shadow-sm"
      />
      <span
        className={`font-display text-xl font-extrabold tracking-tight ${
          light ? "text-white" : "text-ink-800"
        }`}
      >
        Cloth<span className="text-brand-500">Market</span>
      </span>
    </a>
  );
}
