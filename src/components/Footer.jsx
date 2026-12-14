import { Mail } from "lucide-react";
import Container from "./ui/Container.jsx";
import Logo from "./Logo.jsx";
import { navLinks } from "../data/content.js";
import { site } from "../config/site.js";

export default function Footer() {
  const legal = [
    { label: "Privacy Policy", href: site.privacyUrl },
    { label: "Terms of Service", href: site.termsUrl },
    { label: "Delete account", href: site.deleteAccountUrl },
  ].filter((item) => item.href);

  return (
    <footer className="border-t border-ink-200 bg-white">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-500">{site.tagline}</p>
          {site.supportEmail && (
            <a
              href={`mailto:${site.supportEmail}`}
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink-700 hover:text-brand-600"
            >
              <Mail size={16} aria-hidden="true" />
              {site.supportEmail}
            </a>
          )}
        </div>

        <nav aria-label="Footer">
          <h3 className="text-sm font-bold uppercase tracking-widest text-ink-500">Explore</h3>
          <ul className="mt-4 space-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-sm text-ink-600 hover:text-brand-600">
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#download" className="text-sm text-ink-600 hover:text-brand-600">
                Download
              </a>
            </li>
          </ul>
        </nav>

        {legal.length > 0 && (
          <nav aria-label="Legal">
            <h3 className="text-sm font-bold uppercase tracking-widest text-ink-500">Legal</h3>
            <ul className="mt-4 space-y-3">
              {legal.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-ink-600 hover:text-brand-600"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </Container>

      <div className="border-t border-ink-100">
        <Container className="flex flex-col items-center justify-between gap-2 py-6 text-xs text-ink-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>Made in India for people who love clothes.</p>
        </Container>
      </div>
    </footer>
  );
}
