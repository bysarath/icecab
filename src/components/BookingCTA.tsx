import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const BookingCTA = () => {
  return (
    <section className="py-12 px-5 md:px-12 lg:px-20 bg-primary" id="book">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto text-center"
      >
        <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
          Ready to book your ride?
        </h2>
        <p className="font-body text-primary-foreground/60 text-base md:text-lg mb-10 max-w-lg mx-auto">
          Get in touch now. We'll confirm your booking within minutes.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            asChild
            size="lg"
            className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-body font-semibold text-base px-10 py-6 rounded-full shadow-lg"
          >
            <a href="tel:+4407355588845">
              <Phone className="mr-2 h-5 w-5" />
              Call to Book
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            className="bg-whatsapp text-whatsapp-foreground hover:bg-whatsapp/90 font-body font-semibold text-base px-10 py-6 rounded-full shadow-lg"
          >
            <a href="https://wa.me/4407355588845" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="mr-2 h-5 w-5" />
              Book via WhatsApp
            </a>
          </Button>
        </div>
      </motion.div>
    </section>
  );
};

export default BookingCTA;
