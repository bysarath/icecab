import { Shield, Star, PoundSterling, Users, Clock, CreditCard } from "lucide-react";
import { motion } from "framer-motion";

const reasons = [
  { icon: Shield, title: "Trusted & Safe", description: "The driver's DBS checked, fully licensed, and PCO registered for your peace of mind." },
  { icon: CreditCard, title: "Fixed Fares", description: "No surge pricing, no hidden fees. Know your fare before you ride." },
  { icon: Clock, title: "24/7 Availability", description: "Round the clock service, early mornings to late nights — we're always ready." },
  { icon: Star, title: "5-Star Rated", description: "Hundreds of satisfied customers across the UK trust us for every journey." },
  { icon: Users, title: "Professional Driver", description: "Experienced, courteous driver who know every route across the UK." },
  { icon: PoundSterling, title: "Easy Payments", description: "Pay by card, cash, or contactless. Simple and seamless every time." },
];

const WhyChooseUs = () => {
  return (
    <section className="py-12 px-5 md:px-12 lg:px-20 bg-background" id="why-us">
      <div className="max-w-6xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-muted-foreground font-body font-medium text-sm mb-3 text-center"
        >
          Why choose us?
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-center mb-6 text-balance max-w-2xl mx-auto"
        >
          We connect you with nearby driver in seconds.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="text-muted-foreground font-body text-base text-center mb-16 max-w-lg mx-auto"
        >
          No long waits, no stress. Just reliable rides when you need them.
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-card rounded-2xl p-7 border border-border hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className="mb-3 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <reason.icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-heading text-lg font-bold text-card-foreground">
                  {reason.title}
                </h3>
              </div>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
