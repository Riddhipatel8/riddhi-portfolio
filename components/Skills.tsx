import Section from "./Section";
import { skills } from "@/data/portfolio";

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {skills.map(({ title, icon: Icon, items }) => (
          <div
            key={title}
            className="p-6 rounded-xl bg-card border border-line hover:border-accent transition-colors"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded-lg bg-accent/10 text-accent">
                <Icon size={20} />
              </div>
              <h3 className="font-semibold">{title}</h3>
            </div>

            <div className="flex flex-wrap gap-2">
              {items.map((item) => (
                <span key={item} className="text-xs font-mono px-2 py-1 rounded-md border border-line text-muted">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}