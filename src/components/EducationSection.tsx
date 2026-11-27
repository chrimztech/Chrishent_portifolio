import { GraduationCap, UserRound } from "lucide-react";
import Section, { Reveal } from "@/components/Section";
import { education, references } from "@/data/profile";

const EducationSection = () => (
  <Section
    id="education"
    eyebrow="Education"
    title={
      <>
        Education & <span className="text-gradient">qualifications</span>
      </>
    }
  >
    <Reveal>
      <ol className="card-surface divide-y divide-border">
        {education.map((e) => (
          <li key={e.qualification} className="grid gap-2 p-5 sm:grid-cols-[80px_1fr_auto] sm:items-center sm:gap-6">
            <span className="font-mono text-sm text-primary">{e.year}</span>
            <div className="flex gap-3">
              <GraduationCap className="mt-0.5 hidden h-5 w-5 shrink-0 text-muted-foreground sm:block" />
              <div>
                <p className="font-medium text-foreground">{e.qualification}</p>
                <p className="text-sm text-muted-foreground">{e.institution}</p>
              </div>
            </div>
            <span
              className={`justify-self-start rounded-full px-2.5 py-0.5 text-xs sm:justify-self-end ${
                e.status === "Awarded"
                  ? "bg-primary/10 text-primary"
                  : "bg-secondary text-secondary-foreground"
              }`}
            >
              {e.status === "Awarded" ? "Awarded" : "Completed — provisional"}
            </span>
          </li>
        ))}
      </ol>
    </Reveal>

    <Reveal className="mt-16">
      <h3 className="mb-2 text-xl font-semibold text-foreground">Professional references</h3>
      <p className="mb-6 text-sm text-muted-foreground">Contact details available on request.</p>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {references.map((r) => (
          <li key={r.name} className="card-surface p-5">
            <UserRound className="mb-3 h-5 w-5 text-primary" />
            <p className="font-medium text-foreground">{r.name}</p>
            <p className="text-sm text-muted-foreground">{r.role}</p>
            <p className="text-sm text-muted-foreground">{r.org}</p>
          </li>
        ))}
      </ul>
    </Reveal>
  </Section>
);

export default EducationSection;
