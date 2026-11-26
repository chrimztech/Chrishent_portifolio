import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const categories = [
  {
    title: "Frontend",
    techs: [
      { name: "React", color: "hsl(197, 71%, 53%)" },
      { name: "HTML5", color: "hsl(12, 77%, 52%)" },
      { name: "CSS3", color: "hsl(228, 77%, 52%)" },
      { name: "Tailwind", color: "hsl(198, 93%, 60%)" },
    ],
  },
  {
    title: "Backend",
    techs: [
      { name: "Java", color: "hsl(20, 80%, 50%)" },
      { name: "Spring Boot", color: "hsl(110, 45%, 45%)" },
      { name: "PHP", color: "hsl(232, 36%, 52%)" },
      { name: "Golang", color: "hsl(192, 68%, 50%)" },
    ],
  },
  {
    title: "Mobile",
    techs: [
      { name: "Flutter", color: "hsl(209, 83%, 56%)" },
      { name: "Dart", color: "hsl(194, 70%, 45%)" },
    ],
  },
  {
    title: "Database",
    techs: [
      { name: "PostgreSQL", color: "hsl(210, 55%, 50%)" },
      { name: "MySQL", color: "hsl(200, 60%, 45%)" },
      { name: "SQL", color: "hsl(0, 0%, 55%)" },
    ],
  },
  {
    title: "Tools & DevOps",
    techs: [
      { name: "Git", color: "hsl(10, 70%, 50%)" },
      { name: "GitHub", color: "hsl(0, 0%, 60%)" },
      { name: "Bitbucket", color: "hsl(214, 70%, 50%)" },
    ],
  },
  {
    title: "Infrastructure",
    techs: [
      { name: "LAN/WAN", color: "hsl(172, 66%, 50%)" },
      { name: "Windows", color: "hsl(207, 70%, 55%)" },
      { name: "Ubuntu", color: "hsl(14, 70%, 50%)" },
    ],
  },
];

const TechStackSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="tech" className="section-padding bg-secondary/20">
      <div className="container mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-mono text-sm mb-2 tracking-widest">02. TECH STACK</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-12">
            Technologies I <span className="text-gradient">Work With</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: ci * 0.1 }}
              className="glass glow-border rounded-xl p-6"
            >
              <h3 className="text-sm font-mono text-primary mb-4 uppercase tracking-wider">{cat.title}</h3>
              <div className="flex flex-wrap gap-2">
                {cat.techs.map((t) => (
                  <span
                    key={t.name}
                    className="px-3 py-1.5 rounded-lg text-sm font-medium border border-border/50 hover:border-primary/30 transition-colors"
                    style={{ backgroundColor: `${t.color}15`, color: t.color }}
                  >
                    {t.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;
