import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Printer } from "lucide-react";
import {
  additionalProjects,
  approach,
  education,
  experience,
  profile,
  projects,
  references,
  services,
  strengths,
  toolkit,
  training,
} from "@/data/profile";

const H = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mt-7 mb-3 border-b-2 border-teal-700 pb-1 text-[13px] font-bold uppercase tracking-[0.14em] text-teal-800">
    {children}
  </h2>
);

const CV = () => {
  useEffect(() => {
    const prev = document.title;
    document.title = `${profile.name} — CV`;
    return () => {
      document.title = prev;
    };
  }, []);

  return (
    <div className="cv-root min-h-screen bg-neutral-200 py-8 text-neutral-900 print:bg-white print:py-0">
      <div className="no-print mx-auto mb-6 flex max-w-[210mm] items-center justify-between px-4">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-neutral-700 hover:text-teal-800">
          <ArrowLeft className="h-4 w-4" /> Back to portfolio
        </Link>
        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-lg bg-teal-800 px-4 py-2 text-sm font-medium text-white hover:bg-teal-900"
        >
          <Printer className="h-4 w-4" /> Print / Save as PDF
        </button>
      </div>

      <article className="mx-auto max-w-[210mm] bg-white px-[16mm] py-[14mm] text-[12.5px] leading-[1.55] shadow-xl print:max-w-none print:p-0 print:shadow-none">
        <header className="border-b border-neutral-300 pb-4">
          <h1 className="text-[26px] font-extrabold tracking-tight text-neutral-950">{profile.name.toUpperCase()}</h1>
          <p className="mt-1 text-[13px] font-semibold text-teal-800">{profile.title}</p>
          <p className="text-[11.5px] uppercase tracking-wider text-neutral-500">{profile.focus.join(" · ")}</p>
          <p className="mt-2 text-[12px] text-neutral-700">
            {profile.location} &nbsp;|&nbsp; {profile.phone} &nbsp;|&nbsp; {profile.email} &nbsp;|&nbsp; {profile.githubLabel}
          </p>
        </header>

        <H>Professional Profile</H>
        <div className="space-y-2 text-neutral-800">
          {profile.summary.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </div>

        <H>Core Value Proposition</H>
        <ul className="list-disc space-y-1 pl-5 text-neutral-800">
          {services.map((s) => (
            <li key={s.title}>
              <b>{s.title}:</b> {s.desc}
            </li>
          ))}
        </ul>

        <H>Professional Experience</H>
        <div className="space-y-4">
          {experience.map((e) => (
            <section key={e.title} className="break-inside-avoid-page">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="font-bold text-neutral-950">
                  {e.title} <span className="font-normal text-neutral-600">| {e.org}</span>
                </h3>
                <span className="text-[11.5px] text-neutral-600">
                  {e.period} · {e.location}
                </span>
              </div>
              <ul className="mt-1 list-disc space-y-0.5 pl-5 text-neutral-800">
                {e.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <H>Training Delivery and Course Development</H>
        <ul className="list-disc space-y-0.5 pl-5 text-neutral-800">
          {training.map((t) => (
            <li key={t.title}>
              <b>{t.title}</b> ({t.format}): {t.desc}
            </li>
          ))}
        </ul>

        <H>Education and Qualifications</H>
        <table className="w-full border-collapse text-left text-[12px]">
          <thead>
            <tr className="border-b border-neutral-300 text-[11px] uppercase tracking-wider text-neutral-500">
              <th className="py-1 pr-3 font-semibold">Year</th>
              <th className="py-1 pr-3 font-semibold">Qualification</th>
              <th className="py-1 pr-3 font-semibold">Institution</th>
              <th className="py-1 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {education.map((e) => (
              <tr key={e.qualification} className="border-b border-neutral-200 align-top">
                <td className="py-1.5 pr-3">{e.year}</td>
                <td className="py-1.5 pr-3 font-medium">{e.qualification}</td>
                <td className="py-1.5 pr-3">{e.institution}</td>
                <td className="py-1.5">{e.status}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <H>Selected Systems and Project Portfolio</H>
        <div className="space-y-2.5">
          {projects.map((p) => (
            <section key={p.title} className="break-inside-avoid-page">
              <h3 className="font-bold text-neutral-950">
                {p.title} <span className="font-normal text-neutral-600">| {p.stack.join(" · ")}</span>
              </h3>
              <p className="text-neutral-800">{p.summary}</p>
            </section>
          ))}
        </div>

        <H>Additional Digital Projects</H>
        <ul className="list-disc space-y-0.5 pl-5 text-neutral-800">
          {additionalProjects.map((p) => (
            <li key={p.title}>
              <b>{p.title}</b> — {p.desc}
            </li>
          ))}
        </ul>

        <H>Delivery Approach</H>
        <ul className="list-disc space-y-0.5 pl-5 text-neutral-800">
          {approach.map((a) => (
            <li key={a.step}>
              <b>{a.step}:</b> {a.desc}
            </li>
          ))}
        </ul>

        <H>Technical Toolkit</H>
        <table className="w-full border-collapse text-left text-[12px]">
          <tbody>
            {toolkit.map((t) => (
              <tr key={t.label} className="border-b border-neutral-200 align-top">
                <th className="w-[34%] py-1.5 pr-3 text-[11px] font-semibold uppercase tracking-wider text-neutral-600">
                  {t.label}
                </th>
                <td className="py-1.5 text-neutral-800">{t.items.join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <H>Key Strengths</H>
        <ul className="list-disc space-y-0.5 pl-5 text-neutral-800">
          {strengths.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>

        <H>Professional References</H>
        <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-neutral-800">
          {references.map((r) => (
            <div key={r.name}>
              <p className="font-semibold text-neutral-950">{r.name}</p>
              <p>
                {r.role}, {r.org}
              </p>
            </div>
          ))}
        </div>
        <p className="mt-2 text-[11.5px] italic text-neutral-600">Referee contact details available on request.</p>

        <H>Availability</H>
        <p className="text-neutral-800">{profile.availability}</p>
      </article>
    </div>
  );
};

export default CV;
