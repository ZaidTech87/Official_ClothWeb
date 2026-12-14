import { ShieldCheck, Smartphone } from "lucide-react";
import Container from "./ui/Container.jsx";
import Reveal from "./ui/Reveal.jsx";
import DownloadButton from "./DownloadButton.jsx";
import { site, hasApk } from "../config/site.js";

export default function DownloadCTA() {
  return (
    <section id="download" className="px-4 py-16 sm:px-6 sm:py-24">
      <Reveal>
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-ink-800 px-6 py-16 text-center sm:px-12 sm:py-20">
          <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-brand-500/30 blur-3xl" aria-hidden="true" />
          <div className="pointer-events-none absolute -bottom-24 -right-10 h-80 w-80 rounded-full bg-indigo-500/30 blur-3xl" aria-hidden="true" />

          <Container className="relative">
            <img
              src="/logo-mark.png"
              alt=""
              width="72"
              height="72"
              className="mx-auto h-[72px] w-[72px] rounded-2xl shadow-glow"
            />
            <h2 className="mx-auto mt-6 max-w-2xl text-3xl font-extrabold !text-white sm:text-5xl">
              Ready to find your next outfit?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base text-ink-200 sm:text-lg">
              Download ClothMarket for Android and start buying, selling and chatting today.
            </p>

            <div className="mt-9 flex flex-col items-center gap-3">
              <DownloadButton variant="primary" />
              {site.apkVersion && hasApk && (
                <p className="text-xs text-ink-400">Version {site.apkVersion}</p>
              )}
            </div>

            <ul className="mt-10 flex flex-col items-center justify-center gap-3 text-sm text-ink-200 sm:flex-row sm:gap-8">
              <li className="flex items-center gap-2">
                <Smartphone size={16} className="text-brand-400" aria-hidden="true" />
                Made for Android phones
              </li>
              <li className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-brand-400" aria-hidden="true" />
                Install only from this official page
              </li>
            </ul>

            {hasApk && (
              <p className="mx-auto mt-8 max-w-md text-xs leading-relaxed text-ink-400">
                When you open the file, Android may ask you to allow installs from your browser. Allow it for this
                one install, then switch it off again.
              </p>
            )}
          </Container>
        </div>
      </Reveal>
    </section>
  );
}
