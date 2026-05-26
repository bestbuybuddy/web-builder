import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MarqueeTicker from "@/components/MarqueeTicker";
import StatsBar from "@/components/StatsBar";
import PropertyTypes from "@/components/PropertyTypes";
import FeaturedListings from "@/components/FeaturedListings";
import Areas from "@/components/Areas";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import TrustSection from "@/components/TrustSection";
import Footer from "@/components/Footer";
import WhatsAppFAB from "@/components/WhatsAppFAB";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <MarqueeTicker />
        <StatsBar />
        <PropertyTypes />
        <FeaturedListings />
        <Areas />
        <HowItWorks />
        <Testimonials />
        <TrustSection />
      </main>
      <Footer />
      <WhatsAppFAB />
    </>
  );
}
