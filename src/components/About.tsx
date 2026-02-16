import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download, User } from "lucide-react";

const skills = [
  "Python", "SQL", "Excel", "Power BI",
  "Pandas", "NumPy", "Matplotlib", "Statistics",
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
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-2xl border border-border overflow-hidden flex items-center justify-center mt-8">
              <div className="absolute inset-0 rounded-2xl blur-xl opacity-70 about-profile-glow" />
              <img
                src="/profile-picture.jpg"
                alt="Professional Profile"
                className="relative w-56 h-56 md:w-72 md:h-72 rounded-2xl object-cover border-4 border-white/30 shadow-xl z-10 about-profile-bg"
                style={{ objectPosition: 'top center' }}
              />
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

            <a href="/Emerorota%20Eseoghene%20Gift%20Data%20Analyst%20CV%20pdf.pdf"
              download
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" className="rounded-full group">
                <Download className="mr-2 h-4 w-4 group-hover:-translate-y-0.5 transition-transform" />
                Download Resume
              </Button>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
