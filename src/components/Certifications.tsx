import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Award, ExternalLink } from "lucide-react";

const certifications = [
  {
    name: "Power BI for Beginners",
    org: "Simplilearn",
    date: "2024",
    badge: "/Badges/badge-simplilearn.jfif",
    credentialUrl: "https://www.simplilearn.com/skillup-certificate-landing?token=eyJjb3Vyc2VfaWQiOiIxNzIyIiwiY2VydGlmaWNhdGVfdXJsIjoiaHR0cHM6XC9cL2NlcnRpZmljYXRlcy5zaW1wbGljZG4ubmV0XC9zaGFyZVwvdGh1bWJfNTEwODE0Ml8xNzE0NjUxNjA3LnBuZyIsInVzZXJuYW1lIjoiRU1FUk9ST1RBIEVTRU9HSEVORSBHSUZUIn0%3D&utm_source=shared-certificate&utm_medium=lms&utm_campaign=shared-certificate-promotion&referrer=https%3A%2F%2Flms.simplilearn.com%2Fdashboard%2Fcertificate&_branch_referrer=H4sIAAAAAAAAA8soKSkottLXL87MLcjJ1EssKNDLyczL1k%2FVryxPDcvOywtI90qyrytKTUstKsrMS49PKsovL04tsvUBqkpN8cwDABOay7FBAAAA&%24web_only=true&_branch_match_id=1551984542742152017"
  },
  {
    name: "Project Management Fundamentals",
    org: "Alison",
    date: "2024",
    badge: "/Badges/badge-alison.png",
    upload: "/Alison Certificate.jpg"
  },
  {
    name: "Project Certification",
    org: "Coursera",
    date: "2024",
    badge: "/Badges/badge-coursera.png",
    credentialUrl: "https://coursera.org/verify/project-cert-link"
  },
  {
    name: "Data Analysis Bootcamp",
    org: "Alex The Analyst",
    date: "2026",
    badge: "/Badges/badge-Alex The Analyst.png",
    upload: "/Alex The Analyst Certificate.png"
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
                  <div className="shrink-0 w-12 h-12 rounded-xl bg-accent flex items-center justify-center overflow-hidden">
                    {cert.badge ? (
                      <img src={cert.badge} alt={cert.name + ' badge'} className="h-10 w-10 object-contain" />
                    ) : (
                      <Award className="h-6 w-6 text-primary" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold font-['Space_Grotesk'] text-sm mb-1 leading-snug">{cert.name}</h3>
                    <p className="text-xs text-muted-foreground">{cert.org} • {cert.date}</p>
                    {cert.upload ? (
                      <a
                        href={cert.upload}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 text-xs text-primary hover:underline inline-flex items-center gap-1"
                      >
                        View Certificate Upload <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : cert.credentialUrl ? (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 text-xs text-primary hover:underline inline-flex items-center gap-1"
                      >
                        View Credential <ExternalLink className="h-3 w-3" />
                      </a>
                    ) : null}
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
