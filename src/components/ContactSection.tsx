import { useState } from "react";
import { Github, Mail, MapPin, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import Section, { Reveal } from "@/components/Section";
import { profile } from "@/data/profile";

const topics = [
  "Systems development",
  "Systems analysis",
  "Database / systems administration",
  "E-learning / Moodle",
  "ICT training",
  "ICT project consultancy",
  "Other",
];

const contactItems = [
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: "Phone", value: profile.phone, href: profile.phoneHref },
  { icon: Github, label: "GitHub", value: profile.githubLabel, href: profile.github },
  { icon: MapPin, label: "Location", value: profile.location },
];

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", topic: topics[0], message: "" });

  const update = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill in your name, email and message.");
      return;
    }
    const subject = `${form.topic} enquiry from ${form.name.trim()}`;
    const body = `${form.message.trim()}\n\n—\n${form.name.trim()}\n${form.email.trim()}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    toast.success("Opening your email app to send the message…");
  };

  return (
    <Section
      id="contact"
      muted
      eyebrow="Contact"
      title={
        <>
          Let's work <span className="text-gradient">together</span>
        </>
      }
      intro={profile.availability}
    >
      <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <ul className="space-y-3">
            {contactItems.map((c) => {
              const inner = (
                <>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs text-muted-foreground">{c.label}</span>
                    <span className="block text-sm font-medium text-foreground break-all">{c.value}</span>
                  </span>
                </>
              );
              return (
                <li key={c.label}>
                  {c.href ? (
                    <a
                      href={c.href}
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="card-surface card-hover flex items-center gap-4 p-4"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="card-surface flex items-center gap-4 p-4">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={handleSubmit} className="card-surface space-y-4 p-6 md:p-8" noValidate>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="c-name">Name</Label>
                <Input id="c-name" autoComplete="name" value={form.name} onChange={update("name")} maxLength={100} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="c-email">Email</Label>
                <Input id="c-email" type="email" autoComplete="email" value={form.email} onChange={update("email")} maxLength={255} required />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="c-topic">Enquiry type</Label>
              <select
                id="c-topic"
                value={form.topic}
                onChange={update("topic")}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {topics.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="c-message">Message</Label>
              <Textarea
                id="c-message"
                rows={5}
                value={form.message}
                onChange={update("message")}
                maxLength={2000}
                className="resize-none"
                placeholder="Briefly describe the project, role or assignment…"
                required
              />
            </div>
            <Button type="submit" size="lg" className="w-full font-semibold">
              <Send className="mr-2 h-4 w-4" /> Send message
            </Button>
            <p className="text-center text-xs text-muted-foreground">Opens your email app with the message pre-filled.</p>
          </form>
        </Reveal>
      </div>
    </Section>
  );
};

export default ContactSection;
