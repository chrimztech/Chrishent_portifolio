import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, GraduationCap } from "lucide-react";

const timeline = [
  {
    type: "work",
    title: "Software Developer (Intern)",
    org: "University of Zambia",
    period: "2023 – Present",
    points: [
      "Full-stack development of institutional systems (Library, Counselling, Clinic)",
      "Designed and implemented RESTful APIs with Spring Boot",
      "Built responsive frontends with React and Tailwind CSS",
      "Developed cross-platform mobile applications with Flutter",
      "Collaborated with stakeholders to gather and refine requirements",
    ],
  },
  {
    type: "work",
    title: "Computer Studies Teacher",
    org: "Teaching Experience",
    period: "Previous",
    points: [
      "Taught computer science fundamentals to secondary students",
      "Developed curriculum materials and practical exercises",
      "Mentored students in basic programming concepts",
    ],
  },
  {
    type: "education",
    title: "Bachelor of Computer Applications (BCA)",
    org: "University",
    period: "Completed",
    points: ["Software engineering", "Database management", "Data structures & algorithms"],
  },
  {
    type: "education",
    title: "Bachelor of Education (Educational Psychology)",
    org: "University",
    period: "Completed",
    points: ["Educational psychology", "Instructional design", "Communication & pedagogy"],
  },
];

const ExperienceSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="section-padding bg-secondary/20">
      <div className="container mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-mono text-sm mb-2 tracking-widest">04. EXPERIENCE</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-12">
            My <span className="text-gradient">Journey</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

          <div className="space-y-10">
            {timeline.map((item, i) => {
              const isLeft = i % 2 === 0;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className={`relative flex flex-col md:flex-row ${isLeft ? "md:flex-row" : "md:flex-row-reverse"} items-start gap-8`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-primary -translate-x-1.5 mt-2 z-10 ring-4 ring-background" />

                  {/* Content */}
                  <div className={`ml-12 md:ml-0 md:w-1/2 ${isLeft ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
                    <div className="glass glow-border rounded-xl p-5">
                      <div className={`flex items-center gap-2 mb-2 ${isLeft ? "md:justify-end" : ""}`}>
                        {item.type === "work" ? (
                          <Briefcase className="h-4 w-4 text-primary" />
                        ) : (
                          <GraduationCap className="h-4 w-4 text-accent" />
                        )}
                        <span className="text-xs font-mono text-primary">{item.period}</span>
                      </div>
                      <h3 className="font-bold text-foreground mb-1">{item.title}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{item.org}</p>
                      <ul className={`space-y-1 ${isLeft ? "md:text-right" : ""}`}>
                        {item.points.map((p) => (
                          <li key={p} className="text-xs text-muted-foreground">{p}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
