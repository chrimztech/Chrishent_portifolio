import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Award, BadgeCheck, ExternalLink } from "lucide-react";

const certifications = [
  {
    title: "Oracle Certified Java Developer",
    issuer: "Oracle",
    date: "2024",
    credentialId: "OCP-JAVA-2024",
    url: "#",
    icon: Award,
    color: "hsl(20, 80%, 50%)",
  },
  {
    title: "Spring Professional Certification",
    issuer: "VMware / Pivotal",
    date: "2024",
    credentialId: "SPRING-PRO-2024",
    url: "#",
    icon: BadgeCheck,
    color: "hsl(110, 45%, 45%)",
  },
  {
    title: "React Developer Certificate",
    issuer: "Meta",
    date: "2023",
    credentialId: "META-REACT-2023",
    url: "#",
    icon: Award,
    color: "hsl(197, 71%, 53%)",
  },
  {
    title: "Flutter Development Bootcamp",
    issuer: "Google",
    date: "2023",
    credentialId: "GOOGLE-FLUTTER-2023",
    url: "#",
    icon: BadgeCheck,
    color: "hsl(209, 83%, 56%)",
  },
];

const CertificationsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="certifications" className="section-padding bg-secondary/20">
      <div className="container mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="text-primary font-mono text-sm mb-2 tracking-widest">07. CERTIFICATIONS</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-12">
            Professional <span className="text-gradient">Credentials</span>
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {certifications.map((cert, i) => (
            <motion.a
              key={cert.title}
              href={cert.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass glow-border rounded-xl p-5 group hover:border-primary/30 transition-all duration-300 block"
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${cert.color}15` }}
                >
                  <cert.icon className="h-5 w-5" style={{ color: cert.color }} />
                </div>
                <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="font-semibold text-foreground text-sm mb-1 leading-tight">{cert.title}</h3>
              <p className="text-xs text-muted-foreground mb-2">{cert.issuer}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-primary">{cert.date}</span>
                <span className="text-[10px] text-muted-foreground font-mono">{cert.credentialId}</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
