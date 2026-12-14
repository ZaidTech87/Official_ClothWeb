const variants = {
  primary:
    "bg-brand-500 text-white shadow-glow hover:bg-brand-600 hover:-translate-y-0.5 active:translate-y-0",
  dark: "bg-ink-800 text-white hover:bg-ink-700 hover:-translate-y-0.5 active:translate-y-0",
  ghost: "border border-ink-200 bg-white text-ink-700 hover:border-brand-300 hover:text-brand-700",
  light: "bg-white text-ink-800 hover:bg-brand-50 hover:-translate-y-0.5 active:translate-y-0",
  disabled: "cursor-not-allowed bg-ink-200 text-ink-500",
};

const sizes = {
  md: "h-11 px-5 text-sm",
  lg: "h-14 px-7 text-base",
};

export default function Button({
  as: Tag = "a",
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...rest
}) {
  return (
    <Tag
      className={`inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}
