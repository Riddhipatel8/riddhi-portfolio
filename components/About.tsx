import Section from "./Section";
import { about } from "@/data/portfolio";

export default function About() {
  return (
    <Section id="about" title="About">
      <div className="space-y-4 text-muted max-w-3xl leading-relaxed">
        {about.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>
      {/* TODO: Stats cards */}
    </Section>
  );
}