import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Code2, Database, BarChart3, Calculator, FileSpreadsheet,
  BrainCircuit, PieChart, Table2, GitBranch, Terminal,
  Sigma, TrendingUp,
} from "lucide-react";

const categories = [
  {
    title: "Programming",
    tools: [
      { name: "Python", icon: Code2 },
      { name: "R", icon: Terminal },
      { name: "SQL", icon: Database },
      { name: "Git", icon: GitBranch },
    ],
  },
  {
    title: "Databases",
    tools: [
      { name: "PostgreSQL", icon: Database },
      { name: "MySQL", icon: Table2 },
      { name: "MongoDB", icon: Database },
      { name: "BigQuery", icon: Database },
    ],
  },
  {
    title: "Visualization",
    tools: [
      { name: "Tableau", icon: BarChart3 },
      { name: "Power BI", icon: PieChart },
      { name: "Matplotlib", icon: TrendingUp },
      { name: "Excel", icon: FileSpreadsheet },
    ],
  },
  {
    title: "Statistical Tools",
    tools: [
      { name: "Scikit-learn", icon: BrainCircuit },
      { name: "Pandas", icon: Table2 },
      { name: "NumPy", icon: Sigma },
      { name: "SPSS", icon: Calculator },
    ],
  },
];

const Skills = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 px-6 bg-muted/30">
      <div ref={ref} className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-primary font-medium tracking-widest uppercase text-sm mb-2">What I Use</p>
          <h2 className="text-4xl font-bold font-['Space_Grotesk']">Skills & Tools</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + ci * 0.1 }}
            >
              <h3 className="text-sm font-semibold text-primary mb-4 tracking-wider uppercase">{cat.title}</h3>
              <div className="space-y-3">
                {cat.tools.map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <div
                      key={tool.name}
                      className="flex items-center gap-3 p-3 rounded-lg bg-card border border-border hover:border-primary/40 hover:shadow-sm transition-all duration-200 group cursor-default"
                    >
                      <Icon className="h-5 w-5 text-primary/70 group-hover:text-primary group-hover:scale-110 transition-all" />
                      <span className="text-sm font-medium">{tool.name}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
