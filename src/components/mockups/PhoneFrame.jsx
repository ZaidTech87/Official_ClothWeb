// A simple phone body that wraps an illustrated app screen.
export default function PhoneFrame({ children, className = "", label }) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`relative h-[500px] w-[244px] shrink-0 rounded-[2.4rem] border-[7px] border-ink-800 bg-ink-800 shadow-soft ${className}`}
    >
      <div className="absolute left-1/2 top-2 z-20 h-4 w-16 -translate-x-1/2 rounded-full bg-ink-800" />
      <div className="relative h-full w-full overflow-hidden rounded-[1.8rem] bg-white">{children}</div>
    </div>
  );
}
