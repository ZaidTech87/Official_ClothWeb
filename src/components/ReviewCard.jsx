import { Star } from "lucide-react";

const avatarTones = [
  "from-brand-400 to-brand-600",
  "from-sky-400 to-indigo-600",
  "from-emerald-400 to-teal-600",
  "from-rose-400 to-pink-600",
  "from-violet-400 to-purple-600",
];

function initials(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  const first = parts[0][0];
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}

function toneFor(name) {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  }
  return avatarTones[hash % avatarTones.length];
}

// One review card. `sample` shows a small tag so sample text is never mistaken for a real review.
export default function ReviewCard({ name, role, rating, message, sample = false }) {
  return (
    <figure className="flex h-full w-[300px] flex-col rounded-3xl border border-ink-200 bg-white p-6 shadow-sm sm:w-[340px]">
      <figcaption className="flex items-center gap-3">
        <span
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-sm font-bold text-white ${toneFor(
            name
          )}`}
          aria-hidden="true"
        >
          {initials(name)}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate font-display text-base font-bold text-ink-800">{name}</span>
          {role && <span className="block truncate text-xs text-ink-500">{role}</span>}
        </span>
        {sample && (
          <span className="rounded-full bg-ink-100 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-ink-500">
            Sample
          </span>
        )}
      </figcaption>

      {rating > 0 && (
        <div className="mt-4 flex gap-0.5 text-brand-500" role="img" aria-label={`${rating} out of 5 stars`}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={16}
              fill={i < rating ? "currentColor" : "none"}
              className={i < rating ? "" : "text-ink-200"}
              aria-hidden="true"
            />
          ))}
        </div>
      )}

      <blockquote className="mt-3 line-clamp-6 leading-relaxed text-ink-600">{message}</blockquote>
    </figure>
  );
}