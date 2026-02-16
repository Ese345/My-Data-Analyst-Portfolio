import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowDown, ChevronRight } from "lucide-react";

const FloatingDots = () => {
  const dots = Array.from({ length: 24 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 8 + 6, // larger dots
    duration: Math.random() * 10 + 10,
    delay: Math.random() * 5,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {dots.map((dot) => (
        <motion.div
          key={dot.id}
          className="absolute rounded-full bg-primary/50 shadow-lg"
          style={{
            left: `${dot.x}%`,
            top: `${dot.y}%`,
            width: dot.size,
            height: dot.size,
          }}
          animate={{
            y: [0, -40, 0],
            opacity: [0.5, 0.9, 0.5],
          }}
          transition={{
            duration: dot.duration,
            repeat: Infinity,
            delay: dot.delay,
          }}
        />
      ))}
      {/* Subtle grid lines */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.06]">
        <defs>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" className="text-primary" />
      </svg>
    </div>
  );
};

const Hero = () => {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background mt-10 md:mt-16">
      <FloatingDots />
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl mx-auto text-center rounded-3xl p-8 md:p-12 hero-glass bg-clip-padding">
          {/* Animated blue/grey/white border */}
          <div aria-hidden="true" className="pointer-events-none absolute -inset-1 rounded-[inherit] z-[-1] opacity-50 blur-lg hero-animated-border" />
          {/* Profile picture with animated blue/white glow */}
          <div className="flex justify-center mb-6 mt-8">
            <div className="relative">
              <div className="absolute inset-0 rounded-full blur-xl opacity-80 hero-profile-glow" />
              <img
                src="/profile-picture.jpg"
                alt="Professional Profile"
                className="relative w-36 h-36 md:w-44 md:h-44 rounded-full object-cover border-4 border-white/30 shadow-xl z-10 hero-profile-bg"
                style={{ objectPosition: 'top center' }}
              />
            </div>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-primary font-medium mb-4 tracking-widest uppercase text-sm"
          >
            Hello, I'm
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-5xl md:text-7xl font-bold mb-4 font-['Space_Grotesk'] leading-tight"
          >
            Emerorota{" "}
            <span className="text-gradient">Eseoghene</span>
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-2xl md:text-3xl text-muted-foreground font-light mb-6"
          >
            Data Analyst
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="text-lg text-muted-foreground max-w-xl mx-auto mb-10"
          >
            Turning raw data into actionable insights. I specialize in uncovering
            patterns that drive smarter business decisions.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <Button
              size="lg"
              onClick={() => scrollTo("#projects")}
              className="group rounded-full px-8"
            >
              View Projects
              <ChevronRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollTo("#contact")}
              className="rounded-full px-8"
            >
              Contact Me
            </Button>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ArrowDown className="h-10 w-10 text-primary drop-shadow-lg animate-bounce" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
