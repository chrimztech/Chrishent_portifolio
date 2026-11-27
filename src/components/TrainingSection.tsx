import { Presentation } from "lucide-react";
import Section, { Reveal } from "@/components/Section";
import { training } from "@/data/profile";

const TrainingSection = () => (
  <Section
    id="training"
    muted
    eyebrow="Training"
    title={
      <>
        Courses designed & <span className="text-gradient">delivered</span>
      </>
    }
    intro="Short courses and staff programmes, each with lesson materials, guided practice and assessment — informed by a background in educational psychology."
  >
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {training.map((t, i) => (
        <Reveal key={t.title} delay={(i % 3) * 0.05}>
          <article className="card-surface card-hover h-full p-6">
            <Presentation className="mb-4 h-5 w-5 text-primary" />
            <h3 className="font-semibold text-foreground">{t.title}</h3>
            <p className="mt-1 mb-3 font-mono text-xs text-primary">{t.format}</p>
            <p className="text-sm leading-relaxed text-muted-foreground">{t.desc}</p>
          </article>
        </Reveal>
      ))}
    </div>
  </Section>
);

export default TrainingSection;
