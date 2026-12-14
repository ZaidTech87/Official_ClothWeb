import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import CategoryMarquee from "./components/CategoryMarquee.jsx";
import Features from "./components/Features.jsx";
import HowItWorks from "./components/HowItWorks.jsx";
import AppPreview from "./components/AppPreview.jsx";
import Testimonials from "./components/Testimonials.jsx";
import DownloadCTA from "./components/DownloadCTA.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:shadow-soft"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <CategoryMarquee />
        <Features />
        <HowItWorks />
        <AppPreview />
        <Testimonials />
        <DownloadCTA />
      </main>
      <Footer />
    </>
  );
}
