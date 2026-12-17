import Section from "./Section";
import { about, certifications, projects } from "@/data/portfolio";

// Projects aur certs ki ginti data se apne aap aati hai.
// Sirf "2.5+" haath se update karna hai (Jan / Jul reminder).
const stats = [
  { value: "2.5+", label: "Years in AI" },
  { value: `${projects.length}`, label: "AI Projects" },
  { value: `${certifications.length}`, label: "Microsoft Certs" },
];

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="space-y-4 text-muted max-w-3xl leading-relaxed">
        {about.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4 mt-10">
        {stats.map((stat) => (
          <div key={stat.label} className="p-6 rounded-xl bg-card border border-line text-center">
            <p className="text-3xl md:text-4xl font-bold bg-linear-to-r from-accent to-accent-2 bg-clip-text text-transparent">
              {stat.value}
            </p>
            <p className="mt-1 text-xs md:text-sm text-muted">{stat.label}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
