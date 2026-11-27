import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const Reveal = ({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-80px" }}
    transition={{ duration: 0.5, delay, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);

type SectionProps = {
  id: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
  muted?: boolean;
  className?: string;
};

const Section = ({ id, eyebrow, title, intro, children, muted, className }: SectionProps) => (
  <section id={id} className={cn("section-padding scroll-mt-20", muted && "bg-secondary/30", className)}>
    <div className="container mx-auto max-w-6xl">
      <Reveal className="mb-12 max-w-2xl">
        <p className="eyebrow mb-3">{eyebrow}</p>
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">{title}</h2>
        {intro && <p className="mt-4 text-muted-foreground leading-relaxed">{intro}</p>}
      </Reveal>
      {children}
    </div>
  </section>
);

export default Section;
