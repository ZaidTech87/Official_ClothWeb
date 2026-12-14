import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Container from "./ui/Container.jsx";
import Button from "./ui/Button.jsx";
import Logo from "./Logo.jsx";
import useScrolled from "../hooks/useScrolled.js";
import { navLinks } from "../data/content.js";

export default function Navbar() {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);

  // Close the mobile menu with Escape and stop the page scrolling behind it.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-ink-200/70 bg-white/85 shadow-sm backdrop-blur-lg"
          : "bg-transparent"
      }`}
    >
      <Container className="flex h-16 items-center justify-between sm:h-[72px]">
        <Logo />

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink-600 transition-colors hover:text-brand-600"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button href="#download" size="md" className="hidden sm:inline-flex">
            Get the app
          </Button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-full text-ink-700 transition-colors hover:bg-ink-100 md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </Container>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`overflow-hidden transition-[max-height] duration-300 md:hidden ${
          open ? "max-h-[28rem]" : "max-h-0"
        }`}
      >
        <Container className="pb-6 pt-2">
          <nav className="flex flex-col" aria-label="Mobile">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-ink-100 py-4 text-lg font-semibold text-ink-700"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <Button href="#download" size="lg" className="mt-5 w-full" onClick={() => setOpen(false)}>
            Get the app
          </Button>
        </Container>
      </div>
    </header>
  );
}
