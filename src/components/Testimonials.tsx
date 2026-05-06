import { useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

const testimonials = [
  {
    quote: "Great experience! Booking was seamless, the driver arrived on time, and the car was spotless. I'll definitely ride with IceCab Taxi again!",
    name: "James Carter",
    location: "London",
  },
  {
    quote: "Perfect ride! A punctual and reliable driver, clean vehicle, and smooth trip. I recommend IceCab Taxi to everyone!",
    name: "Sarah Mitchell",
    location: "Manchester",
  },
  {
    quote: "Fantastic service! The driver was polite, the trip was comfortable, and everything went smoothly. Best cab service in the UK!",
    name: "David Thompson",
    location: "Birmingham",
  },
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const totalSlides = testimonials.length;

  const goToPrevious = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goToNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  };

  return (
    <section className="py-12 px-5 md:px-12 lg:px-20 bg-background" id="reviews">
      <div className="max-w-6xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-muted-foreground font-body font-medium text-sm mb-3 text-center"
        >
          Customer reviews
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-center mb-8 md:mb-12 text-balance"
        >
          Why people trust IceCab.
        </motion.h2>

        <div className="md:hidden">
          <div className="mb-1 flex justify-end gap-3">
            <button
              type="button"
              onClick={goToPrevious}
              aria-label="Previous testimonial"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-foreground shadow-sm transition-colors hover:bg-muted"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={goToNext}
              aria-label="Next testimonial"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-background text-foreground shadow-sm transition-colors hover:bg-muted"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="overflow-hidden">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentIndex}
                custom={direction}
                initial={{ x: direction > 0 ? 40 : -40, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: direction > 0 ? -40 : 40, opacity: 0 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
                className="w-full"
              >
                <div className="bg-card rounded-2xl p-8 border border-border flex flex-col">
                  <div className="flex gap-1 mb-5">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="font-body text-sm text-foreground/80 leading-relaxed mb-6 flex-1">
                    "{testimonials[currentIndex].quote}"
                  </p>
                  <div>
                    <p className="font-heading font-bold text-foreground text-sm">{testimonials[currentIndex].name}</p>
                    <p className="font-body text-xs text-muted-foreground">{testimonials[currentIndex].location}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="hidden gap-5 md:grid md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card rounded-2xl p-8 border border-border flex flex-col"
            >
              <div className="flex gap-1 mb-5">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="font-body text-sm text-foreground/80 leading-relaxed mb-6 flex-1">
                "{t.quote}"
              </p>
              <div>
                <p className="font-heading font-bold text-foreground text-sm">{t.name}</p>
                <p className="font-body text-xs text-muted-foreground">{t.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
