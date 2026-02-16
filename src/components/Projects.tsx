import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { ExternalLink, BarChart3, Database, Brain, LineChart } from "lucide-react";
import { Github } from "lucide-react";

const categories = ["All", "Python", "SQL", "Visualization"];

const projects = [
  {
    id: 1,
    title: "Student Application Dashboard",
    description: "Interactive dashboard visualizing student application costs and trends by country and year.",
    fullDescription: "Developed an interactive dashboard using Power BI and Excel to analyze student application costs and trends across different countries and years. The dashboard enables users to filter by country and year, compare costs, and identify key trends, supporting data-driven decision-making for students and institutions.",
    categories: ["Visualization", "Excel"],
    tech: ["Power BI", "Excel"],
    icon: BarChart3,
    cover: "/project-covers/student-dashboard.png",
    github: "https://github.com/Ese345/Student-Application-Dashboard.git", // Replace # with your GitHub link
  },
  {
    id: 2,
    title: "Data Cleaning With SQL",
    description: "Automated cleaning and transformation of raw datasets using advanced SQL queries.",
    fullDescription: "Designed and implemented SQL scripts to clean, standardize, and transform raw data from multiple sources. The project includes handling missing values, removing duplicates, correcting data types, and preparing datasets for analysis, ensuring high data quality for downstream analytics.",
    categories: ["SQL"],
    tech: ["MySQL"],
    icon: Database,
    cover: "/project-covers/data-cleaning-sql.png",
    github: "https://github.com/Ese345/Data-Cleaning-SQL.git", // Replace # with your GitHub link
  },
  {
    id: 3,
    title: "Explanatory Data Analysis with SQL",
    description: "Comprehensive exploratory data analysis using SQL to uncover insights and trends.",
    fullDescription: "Performed exploratory data analysis (EDA) using SQL to summarize, visualize, and interpret large datasets. The project covers descriptive statistics, trend analysis, and data segmentation, providing actionable insights and supporting business intelligence initiatives.",
    categories: ["SQL"],
    tech: ["MySQL"],
    icon: LineChart,
    cover: "/project-covers/eda-sql.png",
    github: "https://github.com/Ese345/Explanatory-Data-Analysis-SQL.git", // Replace # with your GitHub link
  },
  {
    id: 4,
    title: "Data Cleaning with Excel",
    description: "Data cleaning and preparation using Excel formulas, filters, and validation tools.",
    fullDescription: "Utilized Excel's built-in functions, filters, and data validation tools to clean and prepare raw datasets. Techniques include removing duplicates, handling missing values, standardizing formats, and using formulas for data transformation, resulting in clean, analysis-ready data.",
    categories: ["Excel"],
    tech: ["Excel"],
    icon: BarChart3,
    cover: "/project-covers/data-cleaning-excel.png",
    github: "https://github.com/Ese345/Data-Cleaning-Excel.git", // Replace # with your GitHub link
  },
  {
    id: 5,
    title: "Automatic File Sorter with Python",
    description: "Python script that automatically organizes files into folders based on file type.",
    fullDescription: "Developed a Python script to automate file organization by sorting files into designated folders based on their file types and extensions. The script scans a directory, creates folders as needed, and moves files accordingly, streamlining digital workspace management.",
    categories: ["Python"],
    tech: ["Python"],
    icon: Brain,
    cover: "/project-covers/file-sorter-python.png",
    github: "https://github.com/Ese345/Automatic-File-Sorter.git", // Replace # with your GitHub link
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
    <section id="projects" className="py-16 px-2 bg-background">
      <div ref={ref} className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <p className="text-primary font-semibold tracking-widest uppercase text-base mb-2">Featured Work</p>
          <h2 className="text-4xl font-extrabold font-['Space_Grotesk'] text-gradient-goldblue mb-2">Projects</h2>
          <div className="mx-auto w-20 h-1 rounded-full project-card-gradient opacity-90 mb-2" />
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

        {/* Responsive grid layout for project cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10 xl:gap-12">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => {
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex"
                >
                  <Card
                    className="group flex flex-col justify-between h-full w-full min-h-[280px] max-w-full mx-auto cursor-pointer border border-border shadow-xl bg-clip-padding relative overflow-hidden transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl hover:z-10 hover:-translate-y-1 rounded-3xl project-card"
                    onClick={() => setSelectedProject(project)}
                  >
                    {/* Animated accent border */}
                    <div aria-hidden="true" className="pointer-events-none absolute -inset-1 rounded-[inherit] z-[-1] opacity-30 blur-lg project-animated-border" />
                    <div className="h-36 flex items-center justify-center rounded-t-3xl overflow-hidden bg-black/30">
                      <img
                        src={project.cover}
                        alt={project.title + ' cover'}
                        className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                        style={{ maxHeight: '100%', maxWidth: '100%' }}
                      />
                    </div>
                    <CardContent className="p-4 flex flex-col flex-1">
                      <h3 className="text-lg font-extrabold font-['Space_Grotesk'] mb-1 text-primary">
                        {project.title}
                      </h3>
                      <p className="text-sm text-white/80 mb-2 line-clamp-2">{project.description}</p>
                      <div className="flex flex-wrap items-center gap-1.5 mt-auto">
                        {project.tech.map((t) => (
                          <Badge key={t} variant="outline" className="text-xs bg-gradient-to-r from-blue-700 via-white to-gray-400 text-black border-none px-2 py-0.5">
                            {t}
                          </Badge>
                        ))}
                        {project.github && project.github !== "#" && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ml-2 text-gray-300 hover:text-primary transition-colors"
                            title="View on GitHub"
                          >
                            <Github className="h-5 w-5" />
                          </a>
                        )}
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
          {selectedProject?.github && selectedProject.github !== "#" && (
            <Button asChild variant="outline" className="mt-4 rounded-full w-fit">
              <a href={selectedProject.github} target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-4 w-4" /> View on GitHub
              </a>
            </Button>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Projects;
