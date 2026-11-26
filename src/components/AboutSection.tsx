import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, GraduationCap, Lightbulb, Users } from "lucide-react";
import profileImg from "@/assets/profile.jpg";

const highlights = [
  { icon: Code2, title: "Full Stack Dev", desc: "End-to-end application development" },
  { icon: GraduationCap, title: "Dual Degrees", desc: "BCA & B.Ed (Educational Psychology)" },
  { icon: Lightbulb, title: "Problem Solver", desc: "Building real-world institutional systems" },
  { icon: Users, title: "Team Player", desc: "Collaborative & communicative" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding">
      <div className="container mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-mono text-sm mb-2 tracking-widest">01. ABOUT ME</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-8">
            Who I <span className="text-gradient">Am</span>
          </h2>
        </motion.div>

        {/* Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex justify-center mb-12"
        >
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-br from-primary via-accent to-primary rounded-full blur-md opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="relative w-44 h-44 md:w-56 md:h-56 rounded-full overflow-hidden border-2 border-primary/30">
              <img
                src={profileImg}
                alt="Matakala Chrishent Mutondo"
                className="w-full h-full object-cover"
                loading="lazy"
                width={512}
                height={512}
              />
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-5 text-muted-foreground leading-relaxed"
          >
            <p>
              I'm a passionate Software Developer based in <span className="text-foreground font-medium">Lusaka, Zambia</span>, specializing in building scalable, production-ready systems. With a unique combination of a <span className="text-foreground font-medium">Bachelor of Computer Applications</span> and a <span className="text-foreground font-medium">Bachelor of Education in Educational Psychology</span>, I bring both technical expertise and strong communication skills to every project.
            </p>
            <p>
              My experience at the <span className="text-foreground font-medium">University of Zambia</span> has given me hands-on expertise in designing and deploying enterprise-level applications—from digital library platforms to clinic management systems—all built with modern tech stacks.
            </p>
            <p>
              I thrive on turning complex problems into elegant, user-friendly solutions. Whether it's architecting robust backend APIs with Spring Boot, crafting responsive UIs with React, or building cross-platform mobile apps with Flutter, I am committed to delivering excellence.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              {["Adaptability", "Time Management", "Communication", "Analytical Thinking", "Leadership"].map((s) => (
                <span key={s} className="px-3 py-1 rounded-full text-xs font-mono bg-secondary text-secondary-foreground">
                  {s}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-2 gap-4"
          >
            {highlights.map((h) => (
              <div
                key={h.title}
                className="glass glow-border rounded-xl p-5 hover:border-primary/30 transition-all group"
              >
                <h.icon className="h-6 w-6 text-primary mb-3 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-foreground text-sm mb-1">{h.title}</h3>
                <p className="text-xs text-muted-foreground">{h.desc}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
