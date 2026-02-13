import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download, User } from "lucide-react";

const skills = [
  "Python", "SQL", "R", "Excel", "Tableau", "Power BI",
  "Pandas", "NumPy", "Matplotlib", "Scikit-learn", "Statistics", "ETL",
];

const About = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 px-6">
      <div ref={ref} className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-medium tracking-widest uppercase text-sm mb-2">Get to know me</p>
          <h2 className="text-4xl font-bold font-['Space_Grotesk']">About Me</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl bg-accent flex items-center justify-center border border-border overflow-hidden">
              <User className="h-24 w-24 text-primary/40" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <p className="text-muted-foreground leading-relaxed mb-4">
              I'm a data analyst passionate about transforming complex datasets into
              clear, actionable insights. With expertise in Python, SQL, and modern
              visualization tools, I help businesses make data-driven decisions.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              My approach combines statistical rigor with creative storytelling to
              uncover hidden patterns and deliver compelling narratives from data.
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {skills.map((skill, i) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.3, delay: 0.4 + i * 0.05 }}
                >
                  <Badge
                    variant="secondary"
                    className="px-3 py-1 hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                  >
                    {skill}
                  </Badge>
                </motion.div>
              ))}
            </div>

            <Button variant="outline" className="rounded-full group">
              <Download className="mr-2 h-4 w-4 group-hover:-translate-y-0.5 transition-transform" />
              Download Resume
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
