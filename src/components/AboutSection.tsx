import { CheckCircle2 } from "lucide-react";
import Section, { Reveal } from "@/components/Section";
import { profile, strengths } from "@/data/profile";

const facts = [
  { label: "Current role", value: "Systems Developer (Contract), UNZA CICT" },
  { label: "Concurrent role", value: "Acting Course Administrator, TeLS" },
  { label: "Education", value: "BCA (IGNOU) · B.Ed Educational Psychology (UNZA)" },
  { label: "Based in", value: profile.location },
];

const AboutSection = () => (
  <Section
    id="about"
    eyebrow="About"
    title={
      <>
        Technical delivery with a <span className="text-gradient">user-centred</span> approach
      </>
    }
  >
    <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
      <Reveal className="space-y-5 leading-relaxed text-muted-foreground">
        {profile.summary.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
        <p>
          Works across{" "}
          <span className="text-foreground">
            React/TypeScript, Java/Spring Boot, Flutter/Dart, Python/YOLO, PostgreSQL 16, MySQL/MariaDB, Docker, Nginx
          </span>{" "}
          and <span className="text-foreground">Ubuntu Linux</span>.
        </p>
      </Reveal>

      <Reveal delay={0.1} className="space-y-6">
        <dl className="card-surface divide-y divide-border">
          {facts.map((f) => (
            <div key={f.label} className="px-5 py-4">
              <dt className="text-xs uppercase tracking-wider text-muted-foreground">{f.label}</dt>
              <dd className="mt-1 text-sm font-medium text-foreground">{f.value}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </div>

    <Reveal delay={0.1} className="mt-14">
      <h3 className="mb-5 text-lg font-semibold text-foreground">Key strengths</h3>
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {strengths.map((s) => (
          <li key={s} className="card-surface flex gap-3 p-5 text-sm leading-relaxed text-muted-foreground">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
            <span>{s}</span>
          </li>
        ))}
      </ul>
    </Reveal>
  </Section>
);

export default AboutSection;
