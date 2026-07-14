import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import JourneySection from "./components/JourneySection";
import OfferSection from "./components/OfferSection";
import TestimonialSection from "./components/TestimonialSection";
import SiteFooter from "./components/SiteFooter";

export default function App() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <Hero />
        <JourneySection />
        <OfferSection />
        <TestimonialSection />
      </main>
      <SiteFooter />
    </div>
  );
}
