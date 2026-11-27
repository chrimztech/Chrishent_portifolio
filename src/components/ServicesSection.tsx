import { ClipboardList, Code2, Database, GraduationCap, Server, Workflow, type LucideIcon } from "lucide-react";
import Section, { Reveal } from "@/components/Section";
import { approach, services, type ServiceIcon } from "@/data/profile";

const icons: Record<ServiceIcon, LucideIcon> = {
  analysis: ClipboardList,
  code: Code2,
  database: Database,
  server: Server,
  elearning: GraduationCap,
  projects: Workflow,
};

const ServicesSection = () => (
  <Section
    id="services"
    muted
    eyebrow="What I do"
    title={
      <>
        Core <span className="text-gradient">capabilities</span>
      </>
    }
    intro="From the first stakeholder interview to production operations and user training — one accountable person across the lifecycle."
  >
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((s, i) => {
        const Icon = icons[s.icon];
        return (
          <Reveal key={s.title} delay={i * 0.05}>
            <article className="card-surface card-hover h-full p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mb-2 font-semibold text-foreground">{s.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
            </article>
          </Reveal>
        );
      })}
    </div>

    <Reveal className="mt-20">
      <h3 className="mb-2 text-xl font-semibold text-foreground">Delivery approach</h3>
      <p className="mb-8 max-w-2xl text-sm text-muted-foreground">
        A repeatable process that keeps stakeholders involved and systems maintainable after launch.
      </p>
      <ol className="grid gap-4 md:grid-cols-5">
        {approach.map((a, i) => (
          <li key={a.step} className="relative card-surface p-5">
            <span className="font-mono text-xs text-primary">{String(i + 1).padStart(2, "0")}</span>
            <h4 className="mt-2 mb-2 text-sm font-semibold text-foreground">{a.step}</h4>
            <p className="text-xs leading-relaxed text-muted-foreground">{a.desc}</p>
          </li>
        ))}
      </ol>
    </Reveal>
  </Section>
);

export default ServicesSection;
