import { ArrowRight, CheckCheck, Video, Tag, Lock, MessageCircle, Smartphone } from "lucide-react";
import Container from "./ui/Container.jsx";
import Button from "./ui/Button.jsx";
import Reveal from "./ui/Reveal.jsx";
import DownloadButton from "./DownloadButton.jsx";
import FeedScreen from "./mockups/FeedScreen.jsx";
import { site } from "../config/site.js";

const chips = [
  { icon: Smartphone, label: "Android app" },
  { icon: MessageCircle, label: "Chat and calls built in" },
  { icon: Lock, label: "Private media" },
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white pt-28 sm:pt-32 lg:pt-36">
      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="bg-grid absolute inset-0" />
        <div className="absolute -left-24 top-10 h-72 w-72 animate-blob rounded-full bg-brand-300/40 blur-3xl" />
        <div className="absolute -right-20 top-40 h-80 w-80 animate-blob rounded-full bg-indigo-300/30 blur-3xl [animation-delay:-6s]" />
      </div>

      <Container className="relative grid items-center gap-14 pb-20 lg:grid-cols-[1.05fr_0.95fr] lg:pb-28">
        <div className="text-center lg:text-left">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/80 px-4 py-1.5 text-xs font-semibold text-brand-700 shadow-sm backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-brand-500" />
              The clothes marketplace in your pocket
            </span>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl">
              Discover textiles. <span className="text-gradient">Connect & Trade</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink-500 sm:text-lg lg:mx-0">
              {site.name} brings textile sellers and buyers together. Showcase your products, explore collections, connect with people, and chat or video call — all in one app.
            </p>
          </Reveal>

          <Reveal delay={240} className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <DownloadButton />
            <Button href="#how-it-works" variant="ghost" size="lg">
              See how it works
              <ArrowRight size={18} aria-hidden="true" />
            </Button>
          </Reveal>

          {site.apkVersion && (
            <p className="mt-3 text-xs text-ink-500">Version {site.apkVersion} · Android</p>
          )}

          <Reveal delay={320}>
            <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 lg:justify-start">
              {chips.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2 text-sm font-medium text-ink-600">
                  <Icon size={16} className="text-brand-500" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Visual */}
        <Reveal delay={200} className="relative mx-auto flex h-[540px] w-full max-w-md items-center justify-center">
          <div className="absolute h-80 w-80 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 opacity-90 blur-[2px]" aria-hidden="true" />
          <FeedScreen className="relative z-10 animate-float-slow" />

          <div className="absolute left-0 top-16 z-20 hidden animate-float items-center gap-2.5 rounded-2xl bg-white px-3.5 py-2.5 shadow-soft sm:flex">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
              <Tag size={18} aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold text-ink-800">New listing</p>
              <p className="text-[11px] text-ink-500">Cotton Gamcha ·₹30</p>
            </div>
          </div>

          <div className="absolute -right-2 bottom-28 z-20 hidden animate-float-slow items-center gap-2.5 rounded-2xl bg-white px-3.5 py-2.5 shadow-soft [animation-delay:-3s] sm:flex">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-100 text-sky-600">
              <CheckCheck size={18} aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold text-ink-800">Message delivered</p>
              <p className="text-[11px] text-ink-500">Seen just now</p>
            </div>
          </div>

          <div className="absolute bottom-6 left-4 z-20 hidden animate-float items-center gap-2.5 rounded-2xl bg-ink-800 px-3.5 py-2.5 text-white shadow-soft [animation-delay:-1.5s] sm:flex">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500">
              <Video size={18} aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold">Incoming video call</p>
              <p className="text-[11px] text-ink-200">Check the fabric live</p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
