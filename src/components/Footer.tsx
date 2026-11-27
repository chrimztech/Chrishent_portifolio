import { Link } from "react-router-dom";
import { Github, Mail, Phone } from "lucide-react";
import { profile } from "@/data/profile";

const Footer = () => (
  <footer className="border-t border-border px-4 py-10 md:px-8">
    <div className="container mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="font-semibold text-foreground">{profile.name}</p>
        <p className="text-sm text-muted-foreground">{profile.title} · {profile.location}</p>
      </div>
      <div className="flex items-center gap-2">
        {[
          { icon: Mail, href: `mailto:${profile.email}`, label: "Email" },
          { icon: Phone, href: profile.phoneHref, label: "Phone" },
          { icon: Github, href: profile.github, label: "GitHub" },
        ].map((s) => (
          <a
            key={s.label}
            href={s.href}
            aria-label={s.label}
            target={s.href.startsWith("http") ? "_blank" : undefined}
            rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
          >
            <s.icon className="h-4 w-4" />
          </a>
        ))}
        <Link to="/cv" className="ml-2 text-sm text-muted-foreground hover:text-primary">
          Curriculum Vitae
        </Link>
      </div>
    </div>
    <p className="container mx-auto mt-8 max-w-6xl text-xs text-muted-foreground">
      © {new Date().getFullYear()} {profile.name}. All rights reserved.
    </p>
  </footer>
);

export default Footer;
