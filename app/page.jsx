import BookingProvider from "@/components/BookingContext";
import RevealOnScroll from "@/components/RevealOnScroll";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedServices from "@/components/FeaturedServices";
import Offers from "@/components/sections/Offers";
import Portfolio from "@/components/Portfolio";
import ServiceMenu from "@/components/ServiceMenu";
import Team from "@/components/sections/Team";
import Booking from "@/components/Booking";
import Testimonials from "@/components/Testimonials";
import HoursLocation from "@/components/sections/HoursLocation";
import Faq from "@/components/sections/Faq";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import DemoBadge from "@/components/ui/DemoBadge";
import StructuredData from "@/components/StructuredData";

export default function Page() {
  return (
    <BookingProvider>
      <StructuredData />
      <RevealOnScroll />
      <Navbar />
      <main>
        <Hero />
        <FeaturedServices />
        <Offers />
        <Portfolio />
        <ServiceMenu />
        <Team />
        <Booking />
        <Testimonials />
        <HoursLocation />
        <Faq />
      </main>
      <Footer />
      <FloatingContact />
      <DemoBadge />
    </BookingProvider>
  );
}
