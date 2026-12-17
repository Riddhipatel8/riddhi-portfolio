import Section from "./Section";
import { experience } from "@/data/portfolio";

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <div className="border-l border-line pl-6 space-y-10">
        {experience.map((job) => (
          <div key={job.company} className="relative">
            {/* Timeline dot */}
            <span className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-accent" />

            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
              <h3 className="text-lg font-semibold">{job.role}</h3>
              <span className="text-sm font-mono text-muted">{job.period}</span>
            </div>
            <p className="text-accent">
              {job.company} · {job.location}
            </p>

            <ul className="mt-3 space-y-2 text-muted list-disc pl-5">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}