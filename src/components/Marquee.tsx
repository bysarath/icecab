const items = [
  "Airport Transfers",
  "City Rides",
  "Corporate Travel",
  "Long Distance",
  "24/7 Service",
  "Fixed Fares",
];

const Marquee = () => {
  return (
    <section className="py-5 bg-primary overflow-hidden">
      <div className="flex w-max min-w-full animate-marquee">
        {[0, 1].map((copyIndex) => (
          <div
            key={copyIndex}
            className="flex shrink-0 whitespace-nowrap"
            aria-hidden={copyIndex === 1}
          >
            {items.map((item, i) => (
              <span
                key={`${copyIndex}-${item}-${i}`}
                className="mx-8 flex items-center gap-3 font-body text-sm text-primary-foreground/70 md:mx-10"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-primary-foreground/30" />
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Marquee;
