import { Github, Linkedin, Mail, Twitter, Heart } from "lucide-react";

const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  { icon: Github, href: "https://github.com", label: "GitHub" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
  { icon: Mail, href: "mailto:chrishent@email.com", label: "Email" },
];

const Footer = () => (
  <footer className="border-t border-border py-12 px-4">
    <div className="container mx-auto">
      <div className="grid md:grid-cols-3 gap-8 mb-8">
        {/* Brand */}
        <div>
          <a href="#" className="text-xl font-bold text-gradient font-mono mb-3 block">
            {"<CM />"}
          </a>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
            Full Stack Developer building scalable digital solutions with Spring Boot, React, and Flutter.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold text-foreground text-sm mb-3">Quick Links</h4>
          <div className="grid grid-cols-2 gap-2">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Social */}
        <div>
          <h4 className="font-semibold text-foreground text-sm mb-3">Connect</h4>
          <div className="flex gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-10 h-10 rounded-full border border-border/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 hover:bg-primary/10 transition-all duration-300"
              >
                <social.icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-border pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} <span className="text-gradient font-mono font-bold">Matakala C. Mutondo</span>. All rights reserved.
        </p>
        <p className="text-xs text-muted-foreground flex items-center gap-1">
          Built with <Heart className="h-3 w-3 text-red-400 fill-red-400" /> using React & Tailwind CSS
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
