import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import Stats from "@/components/Stats";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import BookingCTA from "@/components/BookingCTA";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

const Index = () => {
  return (
    <div className="min-h-screen bg-background scroll-smooth pb-[calc(env(safe-area-inset-bottom)+2.5rem)] md:pb-0">
      <Navbar />
      <Hero />
      <Marquee />
      <Services />
      <Stats />
      <WhyChooseUs />
      <Testimonials />
      <BookingCTA />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default Index;
