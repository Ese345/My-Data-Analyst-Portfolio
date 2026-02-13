import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { ExternalLink, BarChart3, Database, Brain, LineChart } from "lucide-react";

const categories = ["All", "Python", "SQL", "Visualization", "Machine Learning"];

const projects = [
  {
    id: 1,
    title: "Sales Dashboard Analytics",
    description: "Interactive Power BI dashboard analyzing 3 years of sales data across multiple regions.",
    fullDescription: "Built a comprehensive sales analytics dashboard using Power BI that tracks KPIs, revenue trends, and regional performance across 3 years of data. Implemented DAX measures for YoY growth calculations and drill-through pages for detailed analysis. The dashboard helped identify underperforming regions and optimize sales strategies.",
    categories: ["Visualization"],
    tech: ["Power BI", "DAX", "Excel"],
    icon: BarChart3,
  },
  {
    id: 2,
    title: "Customer Churn Prediction",
    description: "Machine learning model predicting customer churn with 92% accuracy using Python and scikit-learn.",
    fullDescription: "Developed a predictive model using logistic regression and random forest classifiers to identify customers at risk of churning. Performed feature engineering on 50+ customer attributes, handled class imbalance with SMOTE, and achieved 92% accuracy. Delivered actionable retention strategies based on key churn indicators.",
    categories: ["Python", "Machine Learning"],
    tech: ["Python", "Scikit-learn", "Pandas", "Matplotlib"],
    icon: Brain,
  },
  {
    id: 3,
    title: "E-commerce Database Design",
    description: "Designed and optimized a normalized database schema for a high-traffic e-commerce platform.",
    fullDescription: "Architected a fully normalized PostgreSQL database handling 1M+ daily transactions. Wrote complex SQL queries for inventory management, revenue reporting, and customer segmentation. Optimized query performance with indexing strategies, reducing average query time by 60%.",
    categories: ["SQL"],
    tech: ["PostgreSQL", "SQL", "Database Design"],
    icon: Database,
  },
  {
    id: 4,
    title: "COVID-19 Trend Analysis",
    description: "Time series analysis and visualization of pandemic trends using Python and Tableau.",
    fullDescription: "Conducted time series analysis on global COVID-19 data, building interactive Tableau dashboards for trend visualization. Used Python for data cleaning and statistical analysis, including rolling averages and growth rate calculations. Published findings in an interactive public dashboard viewed by 5,000+ users.",
    categories: ["Python", "Visualization"],
    tech: ["Python", "Tableau", "Pandas", "NumPy"],
    icon: LineChart,
  },
];

const Projects = () => {
  const [filter, setFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[0] | null>(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const filtered = filter === "All"
    ? projects
    : projects.filter((p) => p.categories.includes(filter));

  return (
    <section id="projects" className="py-24 px-6 bg-muted/30">
      <div ref={ref} className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-primary font-medium tracking-widest uppercase text-sm mb-2">My Work</p>
          <h2 className="text-4xl font-bold font-['Space_Grotesk']">Projects</h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap gap-2 justify-center mb-12"
        >
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={filter === cat ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(cat)}
              className="rounded-full"
            >
              {cat}
            </Button>
          ))}
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => {
              const Icon = project.icon;
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                >
                  <Card className="group hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer h-full"
                    onClick={() => setSelectedProject(project)}
                  >
                    <div className="h-40 bg-accent/50 flex items-center justify-center rounded-t-lg">
                      <Icon className="h-12 w-12 text-primary/60 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-lg font-semibold font-['Space_Grotesk'] mb-2">{project.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{project.description}</p>
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((t) => (
                          <Badge key={t} variant="outline" className="text-xs">
                            {t}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-['Space_Grotesk'] text-xl">{selectedProject?.title}</DialogTitle>
            <DialogDescription>{selectedProject?.description}</DialogDescription>
          </DialogHeader>
          <p className="text-sm text-muted-foreground leading-relaxed">{selectedProject?.fullDescription}</p>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {selectedProject?.tech.map((t) => (
              <Badge key={t} variant="secondary" className="text-xs">{t}</Badge>
            ))}
          </div>
          <Button variant="outline" className="mt-4 rounded-full w-fit">
            <ExternalLink className="mr-2 h-4 w-4" /> View on GitHub
          </Button>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Projects;
