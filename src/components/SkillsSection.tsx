import Section, { Reveal } from "@/components/Section";
import { toolkit } from "@/data/profile";

const SkillsSection = () => (
  <Section
    id="skills"
    eyebrow="Technical toolkit"
    title={
      <>
        Skills & <span className="text-gradient">technologies</span>
      </>
    }
    intro="Tools used in production on live university systems — from analysis and design through code, databases and infrastructure."
  >
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {toolkit.map((group, i) => (
        <Reveal key={group.label} delay={(i % 3) * 0.05}>
          <div className="card-surface h-full p-5">
            <h3 className="mb-4 text-sm font-semibold text-foreground">{group.label}</h3>
            <div className="flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  </Section>
);

export default SkillsSection;
