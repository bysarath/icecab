import { Plane, Building2, MapPin, Car } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: Plane,
    title: "Airport Transfers",
    description: "Hassle-free pickups & drop-offs at all major UK airports. Flight tracking included.",
  },
  {
    icon: Building2,
    title: "Corporate Travel",
    description: "Professional chauffeur service for business meetings, events & executive travel.",
  },
  {
    icon: MapPin,
    title: "Long Distance",
    description: "Comfortable rides for inter-city travel anywhere across the United Kingdom.",
  },
  {
    icon: Car,
    title: "City Rides",
    description: "Every detail handled — modern vehicles, quick booking, and effortless travel.",
  },
];

const Services = () => {
  return (
    <section className="py-12 px-5 md:px-12 lg:px-20 bg-primary" id="services">
      <div className="max-w-6xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-primary-foreground/60 font-body font-medium text-sm mb-3 text-center"
        >
          Our services
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground text-center mb-16 text-balance"
        >
          Flexible transport solutions.
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-primary-foreground/5 backdrop-blur-sm rounded-2xl p-8 border border-primary-foreground/10 hover:bg-primary-foreground/10 transition-all duration-300 group"
            >
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-foreground/10 transition-colors group-hover:bg-primary-foreground/15">
                  <service.icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <h3 className="font-heading text-xl font-bold text-primary-foreground">
                  {service.title}
                </h3>
              </div>
              <p className="font-body text-sm text-primary-foreground/60 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
