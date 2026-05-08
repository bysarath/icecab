import { useState } from "react";
import { Phone, Sun, Moon } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import { AnimatePresence, motion } from "framer-motion";
import icecabLogo from "@/assets/icecab-logo.png";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="flex items-center justify-between px-5 md:px-12 lg:px-20 py-4">
          <a href="#" className="flex items-center h-8 overflow-visible">
            <img
              src={icecabLogo}
              alt="Icecab"
              className="h-8 w-auto object-contain scale-150 origin-left"
              draggable={false}
            />
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">Services</a>
            <a href="#why-us" className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">Why Us</a>
            <a href="#reviews" className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors">Reviews</a>
            <button
              onClick={toggleTheme}
              className="text-muted-foreground hover:text-foreground transition-colors"
              style={{ display: "none" }}
              aria-label="Toggle theme"
            >
              {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>
            <a
              href="tel:+4407355588845"
              className="flex items-center gap-2 bg-primary text-primary-foreground font-body font-semibold text-sm px-6 py-2.5 rounded-full hover:bg-primary/90 transition-colors"
            >
              Book your ride now
            </a>
          </div>

          {/* Mobile controls */}
          <div className="flex md:hidden items-center gap-3">
            <button
              onClick={toggleTheme}
              className="text-muted-foreground hover:text-foreground transition-colors"
              style={{ display: "none" }}
              aria-label="Toggle theme"
            >
              {theme === "light" ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setOpen(!open)}
              className="relative z-[60] inline-flex h-6 w-[25px] flex-col justify-center gap-[5px]"
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              <span
                className="relative h-[2.5px] w-full rounded-md bg-primary"
                style={{
                  top: open ? "7.5px" : "0px",
                  transform: open ? "rotate(45deg)" : "rotate(0deg)",
                  transition: open
                    ? "top 200ms, transform 200ms 100ms"
                    : "top 200ms 100ms, transform 100ms",
                }}
              />
              <span
                className="h-[2.5px] w-full rounded-md bg-primary"
                style={{
                  transform: open ? "scaleX(0)" : "scaleX(1)",
                  transition: "transform 150ms 100ms",
                }}
              />
              <span
                className="relative h-[2.5px] w-full rounded-md bg-primary"
                style={{
                  bottom: open ? "7.5px" : "0px",
                  transform: open ? "rotate(-45deg)" : "rotate(0deg)",
                  transition: open
                    ? "bottom 200ms, transform 200ms 100ms"
                    : "bottom 200ms 100ms, transform 100ms",
                }}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu panel below navbar */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-x-0 bottom-0 top-16 z-40 bg-background/95 backdrop-blur-xl md:hidden flex flex-col items-center justify-start gap-8 pt-12"
          >
            {["Services", "Why Us", "Reviews"].map((item, i) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase().replace(" ", "-")}`}
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.08 }}
                className="font-heading text-3xl font-bold text-foreground hover:text-primary transition-colors"
              >
                {item}
              </motion.a>
            ))}
            <motion.a
              href="tel:+4407355588845"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex items-center gap-2 bg-primary text-primary-foreground font-body font-semibold text-base px-8 py-3.5 rounded-full mt-4"
            >
              <Phone className="w-5 h-5" />
              Book your ride now
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
