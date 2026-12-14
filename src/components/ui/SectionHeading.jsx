import Reveal from "./Reveal.jsx";

export default function SectionHeading({ eyebrow, title, text, align = "center", light = false }) {
  const alignment = align === "center" ? "mx-auto text-center" : "text-left";

  return (
    <Reveal className={`max-w-2xl ${alignment}`}>
      {eyebrow && (
        <span
          className={`mb-4 inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest ${
            light ? "bg-white/10 text-brand-300" : "bg-brand-100 text-brand-700"
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2 className={`text-3xl font-extrabold sm:text-4xl lg:text-5xl ${light ? "!text-white" : ""}`}>
        {title}
      </h2>
      {text && (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${light ? "text-ink-200" : "text-ink-500"}`}>
          {text}
        </p>
      )}
    </Reveal>
  );
}
