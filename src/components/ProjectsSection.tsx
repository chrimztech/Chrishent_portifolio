import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BrainCircuit, GraduationCap, Globe, Layers, Server, Smartphone, type LucideIcon } from "lucide-react";
import Section, { Reveal } from "@/components/Section";
import { additionalProjects, projects, type Project, type ProjectCategory } from "@/data/profile";

const filters: ("All" | ProjectCategory)[] = ["All", "Web", "Mobile", "AI", "Infrastructure", "E-Learning"];

const categoryIcon: Record<ProjectCategory, LucideIcon> = {
  Web: Globe,
  Mobile: Smartphone,
  AI: BrainCircuit,
  Infrastructure: Server,
  "E-Learning": GraduationCap,
};

const ProjectCard = ({ project }: { project: Project }) => {
  const Icon = categoryIcon[project.categories[0]] ?? Layers;
  return (
    <article className="card-surface card-hover flex h-full flex-col overflow-hidden">
      <div className="relative h-44 overflow-hidden border-b border-border">
        {project.image ? (
          <img
            src={project.image}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-grid bg-gradient-to-br from-primary/15 via-card to-accent/15">
            <Icon className="h-12 w-12 text-primary/70" strokeWidth={1.4} />
          </div>
        )}
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {project.categories.map((c) => (
            <span key={c} className="rounded-md bg-background/85 px-2 py-0.5 text-[11px] font-medium text-foreground backdrop-blur">
              {c}
            </span>
          ))}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs text-muted-foreground">{project.context}</p>
        <h3 className="mt-1 mb-3 text-lg font-semibold leading-snug text-foreground">{project.title}</h3>
        <p className="mb-5 flex-1 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((t) => (
            <span key={t} className="chip font-mono">
              {t}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
};

const ProjectsSection = () => {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const visible = filter === "All" ? projects : projects.filter((p) => p.categories.includes(filter));

  return (
    <Section
      id="projects"
      muted
      eyebrow="Portfolio"
      title={
        <>
          Selected systems & <span className="text-gradient">projects</span>
        </>
      }
      intro="Delivery across the full lifecycle: requirements and workflow analysis, architecture, frontend, backend, databases, mobile and AI integration, deployment, administration and user support."
    >
      <Reveal className="mb-8 flex flex-wrap gap-2" >
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                filter === f
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-muted-foreground hover:text-foreground"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </Reveal>

      <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((p) => (
            <motion.div
              key={p.title}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25 }}
            >
              <ProjectCard project={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <Reveal className="mt-16">
        <h3 className="mb-6 text-xl font-semibold text-foreground">Additional digital projects</h3>
        <ul className="grid gap-x-10 gap-y-5 md:grid-cols-2">
          {additionalProjects.map((p) => (
            <li key={p.title} className="border-l-2 border-primary/40 pl-4">
              <p className="text-sm font-medium text-foreground">{p.title}</p>
              <p className="text-sm text-muted-foreground">{p.desc}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
};

export default ProjectsSection;
