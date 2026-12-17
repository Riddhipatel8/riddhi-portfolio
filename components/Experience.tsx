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

            {/* TODO: role (bold), company + location (text-accent), period (text-muted, chhota) */}

            <ul className="mt-3 space-y-2 text-muted list-disc pl-5">
              {/* TODO: job.points ko map karke <li> banao */}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}