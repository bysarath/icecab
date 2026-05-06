import { Star } from "lucide-react";
import { motion } from "framer-motion";
import heroImage from "@/assets/hero-city.jpg";

const Hero = () => {
  return (
    <section className="relative flex items-start overflow-hidden bg-background pt-16 md:min-h-screen md:items-center md:pb-0 md:pt-20">
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-fixed bg-background [background-image:linear-gradient(to_right,hsl(var(--border)/0.55)_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border)/0.55)_1px,transparent_1px)] [background-size:24px_24px] [background-position:12px_12px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_60%,transparent_100%)] [-webkit-mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_60%,transparent_100%)]"
        aria-hidden="true"
      />
      <div className="relative z-10 w-full px-5 py-8 md:px-12 md:py-10 lg:px-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start gap-12 lg:flex-row lg:items-stretch lg:gap-16">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="flex-1"
          >
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-2">
              <motion.span
                className="h-2.5 w-2.5 rounded-full bg-primary"
                animate={{ scale: [1, 1.45, 1], opacity: [0.85, 0.35, 0.85] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              />
              <span className="inline-flex items-center gap-1 font-body text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                <span>Available</span>
                <span aria-hidden="true" className="opacity-60">
                  
                </span>
                <span>24/7</span>
              </span>
            </div>

            <h1 className="mb-6 text-balance font-heading text-4xl font-bold leading-[1.1] text-foreground md:text-5xl lg:text-6xl">
              Get a reliable ride in minutes.
            </h1>
            <p className="mb-10 max-w-md font-body text-base text-muted-foreground md:text-lg">
              With professional driver and real-time tracking, we're changing how you ride, one trip at a time.
            </p>

            <div className="mb-12 flex flex-col items-stretch gap-0 sm:flex-row sm:items-center">
              <span className="rounded-full border border-border bg-surface px-5 py-3.5 font-body text-sm text-muted-foreground sm:rounded-r-none">
                Need a ride fast?
              </span>
              <a
                href="tel:+4407355588845"
                className="rounded-full bg-primary px-6 py-3.5 text-center font-body text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 sm:rounded-l-none"
              >
                +44 0735 558 8845
              </a>
            </div>

            <div className="mb-1 flex items-center gap-1.5">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-primary text-primary" />
              ))}
            </div>
            <p className="font-body text-sm text-muted-foreground">
              More than 500+ satisfied customers
            </p>
          </motion.div>

          {/* Right image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative w-full flex-1"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl lg:h-full lg:aspect-auto">
              <img
                src={heroImage}
                alt="Premium taxi service across the UK"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-1/2 left-1/2 w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-border/50 bg-background/95 p-5 shadow-xl backdrop-blur-md md:w-[calc(100%-3rem)]">
                <h3 className="mb-1.5 font-heading text-base font-bold text-foreground">
                  Your ride, right when you need it.
                </h3>
                <p className="mb-4 font-body text-xs leading-relaxed text-muted-foreground">
                  IceCab Taxi makes city travel effortless - fast pickups, friendly driver, and reliable rides.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full border border-border bg-surface px-3 py-1.5 font-body text-xs text-foreground/70">
                    Book in Seconds
                  </span>
                  <span className="rounded-full border border-border bg-surface px-3 py-1.5 font-body text-xs text-foreground/70">
                    Track in Real-Time
                  </span>
                  <span className="rounded-full border border-border bg-surface px-3 py-1.5 font-body text-xs text-foreground/70">
                    Easy Pay
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Mobile sticky call CTA */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/95 px-4 pt-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] backdrop-blur md:hidden">
        <a
          href="tel:+4407355588845"
          className="block w-full rounded-full bg-primary px-6 py-3.5 text-center font-body text-sm font-semibold text-primary-foreground shadow-sm transition-colors hover:bg-primary/90"
        >
          Call now: +44 0735 558 8845
        </a>
      </div>
    </section>
  );
};

export default Hero;
