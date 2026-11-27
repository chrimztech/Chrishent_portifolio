import { useState } from "react";
import { ChevronDown, MapPin } from "lucide-react";
import Section, { Reveal } from "@/components/Section";
import { experience } from "@/data/profile";

const PREVIEW = 4;

const ExperienceItem = ({ item }: { item: (typeof experience)[number] }) => {
  const [open, setOpen] = useState(false);
  const extra = item.points.length - PREVIEW;
  const points = open ? item.points : item.points.slice(0, PREVIEW);

  return (
    <article className="grid gap-4 md:grid-cols-[220px_1fr] md:gap-10">
      <div className="md:pt-1">
        <p className="font-mono text-sm text-primary">{item.period}</p>
        <p className="mt-1 text-sm font-medium text-foreground">{item.org}</p>
        <p className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="h-3 w-3" /> {item.location}
        </p>
      </div>

      <div className="card-surface p-6">
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
          {item.current && (
            <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary">
              Current
            </span>
          )}
        </div>
        <ul className="space-y-2.5">
          {points.map((p) => (
            <li key={p} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
        {extra > 0 && (
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            {open ? "Show less" : `Show ${extra} more`}
            <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
          </button>
        )}
      </div>
    </article>
  );
};

const ExperienceSection = () => (
  <Section
    id="experience"
    eyebrow="Experience"
    title={
      <>
        Professional <span className="text-gradient">experience</span>
      </>
    }
  >
    <div className="space-y-8">
      {experience.map((item, i) => (
        <Reveal key={item.title} delay={i * 0.04}>
          <ExperienceItem item={item} />
        </Reveal>
      ))}
    </div>
  </Section>
);

export default ExperienceSection;
