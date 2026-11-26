import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    title: "Programming",
    skills: [
      { name: "Java / Spring Boot", level: 90 },
      { name: "React / TypeScript", level: 85 },
      { name: "Flutter / Dart", level: 80 },
      { name: "PHP", level: 75 },
      { name: "Golang", level: 65 },
    ],
  },
  {
    title: "Systems Development",
    skills: [
      { name: "REST API Design", level: 90 },
      { name: "Database Architecture", level: 85 },
      { name: "System Integration", level: 80 },
      { name: "Authentication & Security", level: 85 },
    ],
  },
  {
    title: "Networking & IT",
    skills: [
      { name: "LAN/WAN Setup", level: 75 },
      { name: "OS Management", level: 80 },
      { name: "IT Support", level: 85 },
      { name: "Troubleshooting", level: 85 },
    ],
  },
];

const stats = [
  { label: "Projects Delivered", value: 6 },
  { label: "Years Experience", value: 2 },
  { label: "Technologies", value: 12 },
  { label: "Systems Deployed", value: 4 },
];

const SkillsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="section-padding">
      <div className="container mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-mono text-sm mb-2 tracking-widest">05. SKILLS</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-12">
            My <span className="text-gradient">Expertise</span>
          </h2>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass glow-border rounded-xl p-6 text-center"
            >
              <motion.span
                className="text-3xl md:text-4xl font-black text-gradient block"
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
              >
                {stat.value}+
              </motion.span>
              <span className="text-xs text-muted-foreground font-mono mt-1 block">{stat.label}</span>
            </motion.div>
          ))}
        </div>

        {/* Skill bars */}
        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: ci * 0.15 }}
            >
              <h3 className="text-sm font-mono text-primary mb-5 uppercase tracking-wider">{cat.title}</h3>
              <div className="space-y-4">
                {cat.skills.map((skill, si) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-sm text-foreground">{skill.name}</span>
                      <span className="text-xs text-muted-foreground font-mono">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: "var(--gradient-primary)" }}
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: 0.3 + si * 0.1 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
