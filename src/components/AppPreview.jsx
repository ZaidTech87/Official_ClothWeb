import Container from "./ui/Container.jsx";
import Reveal from "./ui/Reveal.jsx";
import SectionHeading from "./ui/SectionHeading.jsx";
import FeedScreen from "./mockups/FeedScreen.jsx";
import ChatScreen from "./mockups/ChatScreen.jsx";
import CallScreen from "./mockups/CallScreen.jsx";

const screens = [
  { key: "feed", title: "Discover", text: "A clean feed of listings with search.", Screen: FeedScreen },
  { key: "chat", title: "Chat", text: "Text, voice notes and delivery ticks.", Screen: ChatScreen },
  { key: "call", title: "Call", text: "Voice and video calls to check the cloth.", Screen: CallScreen },
];

export default function AppPreview() {
  return (
    <section id="preview" className="relative overflow-hidden py-20 sm:py-28">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-100 blur-3xl" aria-hidden="true" />

      <Container className="relative">
        <SectionHeading
          eyebrow="App preview"
          title="A first look inside"
          text="Illustrations of the main screens. The real app may differ slightly as we keep improving it."
        />

        <div className="hide-scrollbar -mx-4 mt-14 flex snap-x snap-mandatory gap-8 overflow-x-auto px-4 pb-6 sm:mx-0 sm:justify-center sm:overflow-visible sm:px-0">
          {screens.map(({ key, title, text, Screen }, index) => (
            <Reveal
              key={key}
              delay={index * 120}
              className={`flex snap-center flex-col items-center ${index === 1 ? "sm:-mt-6" : "sm:mt-6"}`}
            >
              <Screen />
              <h3 className="mt-6 text-lg font-bold">{title}</h3>
              <p className="mt-1 max-w-[15rem] text-center text-sm text-ink-500">{text}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
