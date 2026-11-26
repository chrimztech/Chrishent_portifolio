import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github, Upload, Stethoscope, Smartphone, Users, BookOpen } from "lucide-react";
import projectLibrary from "@/assets/project-library.jpg";
import projectCounselling from "@/assets/project-counselling.jpg";
import projectClinic from "@/assets/project-clinic.jpg";
import projectMobile from "@/assets/project-mobile.jpg";

const projects = [
  {
    title: "UNZA Digital Library System",
    description: "A full-stack digital library platform for managing academic resources at the University of Zambia.",
    image: projectLibrary,
    features: ["Authentication system", "Resource upload/download", "Role-based access control", "Search & filtering"],
    tech: ["Spring Boot", "React", "PostgreSQL", "REST API"],
    highlight: "Scalable backend architecture serving 1000+ users",
    icon: BookOpen,
    category: "web",
    status: "Deployed",
    github: "https://github.com",
    demo: null,
  },
  {
    title: "UNZA Counselling System",
    description: "Platform for managing student counselling services with secure data handling and appointment workflows.",
    image: projectCounselling,
    features: ["Appointment booking", "Case tracking", "Secure data handling", "Report generation"],
    tech: ["Spring Boot", "React", "PostgreSQL", "JWT Auth"],
    highlight: "Real-world institutional deployment",
    icon: Users,
    category: "web",
    status: "Deployed",
    github: "https://github.com",
    demo: null,
  },
  {
    title: "UNZA Clinic Management System",
    description: "Comprehensive system for managing patient records, medical history, and clinic operations.",
    image: projectClinic,
    features: ["Patient registration", "Medical records management", "Staff management", "Analytics dashboard"],
    tech: ["Spring Boot", "React", "PostgreSQL", "REST API"],
    highlight: "Health system workflow automation",
    icon: Stethoscope,
    category: "web",
    status: "Deployed",
    github: "https://github.com",
    demo: null,
  },
  {
    title: "UNZA Mobile Applications",
    description: "Cross-platform mobile apps for university services, serving both students and staff.",
    image: projectMobile,
    features: ["Android & iOS support", "API integration", "Push notifications", "Offline capability"],
    tech: ["Flutter", "Dart", "PHP", "REST APIs"],
    highlight: "Production-ready apps with ongoing support",
    icon: Smartphone,
    category: "mobile",
    status: "In Progress",
    github: "https://github.com",
    demo: null,
  },
];

const filters = ["all", "web", "mobile"];

const statusColors: Record<string, string> = {
  Deployed: "bg-green-500/10 text-green-400 border-green-500/20",
  "In Progress": "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
};

const ProjectsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section-padding">
      <div className="container mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-mono text-sm mb-2 tracking-widest">03. PROJECTS</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Featured <span className="text-gradient">Work</span>
          </h2>

          <div className="flex gap-3 mb-10">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-1.5 rounded-full text-sm font-mono capitalize transition-all ${
                  filter === f
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {filtered.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="glass glow-border rounded-xl overflow-hidden group hover:border-primary/30 transition-all duration-300"
            >
              <div className="relative overflow-hidden h-48">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent" />
                <div className="absolute bottom-4 left-4 flex items-center gap-3">
                  <project.icon className="h-8 w-8 text-primary" />
                  <span className={`px-2 py-0.5 text-xs font-mono rounded-full border ${statusColors[project.status]}`}>
                    {project.status}
                  </span>
                </div>
                <div className="absolute top-4 right-4 flex gap-2">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-full bg-card/80 backdrop-blur flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-card transition-colors"
                      aria-label="View source code"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-full bg-card/80 backdrop-blur flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-card transition-colors"
                      aria-label="View live demo"
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2">{project.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{project.description}</p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tech.map((t) => (
                    <span key={t} className="px-2 py-0.5 text-xs font-mono rounded bg-primary/10 text-primary">
                      {t}
                    </span>
                  ))}
                </div>

                <ul className="space-y-1 mb-4">
                  {project.features.map((f) => (
                    <li key={f} className="text-xs text-muted-foreground flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-primary" />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="pt-3 border-t border-border">
                  <p className="text-xs text-primary font-mono">⚡ {project.highlight}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
