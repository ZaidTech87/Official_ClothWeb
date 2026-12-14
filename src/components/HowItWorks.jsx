import Container from "./ui/Container.jsx";
import Reveal from "./ui/Reveal.jsx";
import SectionHeading from "./ui/SectionHeading.jsx";
import { steps } from "../data/content.js";

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-ink-50 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="How it works"
          title="From install to deal in three steps"
          text="No complicated setup. Create an account and you are one tap away from your first listing or your first chat."
        />

        <ol className="relative mt-16 grid gap-10 md:grid-cols-3 md:gap-6">
          {/* Connecting line (desktop) */}
          <div
            className="absolute left-[16.6%] right-[16.6%] top-8 hidden border-t-2 border-dashed border-brand-300 md:block"
            aria-hidden="true"
          />

          {steps.map(({ icon: Icon, title, text }, index) => (
            <Reveal as="li" key={title} delay={index * 120} className="relative text-center">
              <span className="relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-500 text-white shadow-glow ring-8 ring-ink-50">
                <Icon size={28} aria-hidden="true" />
              </span>
              <span className="mt-5 inline-block text-xs font-bold uppercase tracking-widest text-brand-600">
                Step {index + 1}
              </span>
              <h3 className="mt-1 text-xl font-bold">{title}</h3>
              <p className="mx-auto mt-2 max-w-xs leading-relaxed text-ink-500">{text}</p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
