import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Award, ExternalLink } from "lucide-react";

const certifications = [
  {
    name: "Google Data Analytics Professional Certificate",
    org: "Google",
    date: "2024",
  },
  {
    name: "IBM Data Science Professional Certificate",
    org: "IBM",
    date: "2024",
  },
  {
    name: "Microsoft Power BI Data Analyst Associate",
    org: "Microsoft",
    date: "2023",
  },
  {
    name: "Tableau Desktop Specialist",
    org: "Tableau",
    date: "2023",
  },
];

const Certifications = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="certifications" className="py-24 px-6">
      <div ref={ref} className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-primary font-medium tracking-widest uppercase text-sm mb-2">Credentials</p>
          <h2 className="text-4xl font-bold font-['Space_Grotesk']">Certifications</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
            >
              <Card className="group hover:shadow-md hover:border-primary/30 transition-all duration-300">
                <CardContent className="p-6 flex gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-accent flex items-center justify-center">
                    <Award className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold font-['Space_Grotesk'] text-sm mb-1 leading-snug">{cert.name}</h3>
                    <p className="text-xs text-muted-foreground">{cert.org} • {cert.date}</p>
                    <button className="mt-2 text-xs text-primary hover:underline inline-flex items-center gap-1">
                      View Credential <ExternalLink className="h-3 w-3" />
                    </button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
