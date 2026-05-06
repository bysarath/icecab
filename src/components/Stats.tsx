import { motion } from "framer-motion";

const stats = [
  { value: "80+", label: "Rides completed so far" },
  { value: "4.9/5", label: "Average customer rating" },
  { value: "24/7", label: "Availability" },
  { value: "Flexible", label: "payment options" },
];

const Stats = () => {
  return (
    <section className="py-12 px-5 md:px-12 lg:px-20 bg-surface">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground text-center mb-4 text-balance max-w-2xl mx-auto"
        >
          Built for the city. Designed for you.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-muted-foreground font-body text-base text-center mb-16 max-w-lg mx-auto"
        >
          Whether rushing to a meeting or heading out, IceCab Taxi is always here to move you forward.
        </motion.p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center bg-card rounded-2xl p-8 border border-border"
            >
              <p className="font-heading text-4xl md:text-5xl font-bold text-primary mb-2">
                {stat.value}
              </p>
              <p className="font-body text-sm text-muted-foreground">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
