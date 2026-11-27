import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, FileText, Github, Mail, MapPin, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import profileImg from "@/assets/profile.jpg";
import { profile, stats } from "@/data/profile";

const HeroSection = () => (
  <section id="top" className="relative overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24 px-4 md:px-8">
    <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
    <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[880px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />

    <div className="container relative mx-auto max-w-6xl">
      <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_1fr]">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            <span className="text-xs font-medium text-primary">Open to consultancy & project assignments</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            {profile.name.split(" ").slice(0, 2).join(" ")}{" "}
            <span className="text-gradient">{profile.name.split(" ").slice(2).join(" ")}</span>
          </h1>

          <p className="mt-4 text-lg font-medium text-foreground/90 md:text-xl">{profile.title}</p>
          <p className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground md:tracking-[0.18em]">
            {profile.focus.map((f, i) => (
              <span key={f} className="whitespace-nowrap">
                {i > 0 && <span className="mr-3 text-primary/60">·</span>}
                {f}
              </span>
            ))}
          </p>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">{profile.tagline}</p>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2">
              <Building2 className="h-4 w-4 text-primary" /> {profile.currentRole}
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" /> {profile.location}
            </span>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="px-6 font-semibold">
              <a href="#projects">
                View my work <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="px-6 font-semibold">
              <Link to="/cv">
                <FileText className="mr-2 h-4 w-4" /> View / Download CV
              </Link>
            </Button>
            <div className="flex items-center gap-2 sm:ml-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Send an email"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-primary/30 via-transparent to-accent/30 blur-2xl" />
          <div className="relative overflow-hidden rounded-2xl border border-border bg-card">
            <img
              src={profileImg}
              alt={`Portrait of ${profile.name}`}
              className="aspect-[4/5] w-full object-cover"
              width={512}
              height={640}
              loading="eager"
            />
          </div>
          <div className="absolute -bottom-5 -left-4 rounded-xl border border-border bg-card/95 px-4 py-3 shadow-xl backdrop-blur sm:-left-8">
            <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Currently</p>
            <p className="text-sm font-semibold text-foreground">Systems Developer · UNZA CICT</p>
          </div>
        </motion.div>
      </div>

      <motion.dl
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-20 grid grid-cols-2 overflow-hidden rounded-xl border border-border bg-border md:grid-cols-4 gap-px"
      >
        {stats.map((s) => (
          <div key={s.label} className="bg-card px-5 py-6">
            <dt className="text-xs text-muted-foreground">{s.label}</dt>
            <dd className="mt-1 text-3xl font-bold tracking-tight text-foreground">{s.value}</dd>
          </div>
        ))}
      </motion.dl>
    </div>
  </section>
);

export default HeroSection;
