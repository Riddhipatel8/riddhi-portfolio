import { Award, ExternalLink, BookOpen } from "lucide-react";
import Section from "./Section";
import { certifications, learning } from "@/data/portfolio";

export default function Certifications() {
  return (
    <Section id="certifications" title="Certifications & Learning">
      <div className="grid md:grid-cols-2 gap-6">
        {certifications.map((cert) => (
          <div key={cert.name} className="flex gap-4 p-6 rounded-xl bg-card border border-line">
            <div className="p-3 h-fit rounded-lg bg-accent/10 text-accent">
              <Award size={24} />
            </div>
            <div>
              <h3 className="font-semibold">{cert.name}</h3>
              <p className="text-sm text-muted">{cert.issuer} · Valid till {cert.validTill}</p>
              {cert.link && (
                <a
                  href={cert.link}
                  target="_blank"
                  className="inline-flex items-center gap-1 text-sm text-accent mt-2 hover:underline"
                >
                  Verify <ExternalLink size={14} />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Currently Learning */}
      <h3 className="text-xl font-semibold mt-12 mb-6">📖 Currently Learning</h3>
      <div className="grid md:grid-cols-2 gap-6">
        {learning.map((course) => (
          <div key={course.name} className="flex gap-4 p-6 rounded-xl bg-card border border-line">
            <div className="p-3 h-fit rounded-lg bg-accent-2/10 text-accent-2">
              <BookOpen size={24} />
            </div>
            <div>
              <h4 className="font-semibold">{course.name}</h4>
              <p className="text-sm text-muted">
                {course.issuer} · Expected: {course.expected}
              </p>

              <span className="inline-flex items-center gap-1.5 mt-3 text-xs px-2 py-1 rounded-full bg-accent-2/10 text-accent-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-2 animate-pulse" />
                In Progress
              </span>

              <div className="flex flex-wrap gap-2 mt-3">
                {course.focus.map((topic) => (
                  <span
                    key={topic}
                    className="text-xs font-mono px-2 py-1 rounded-md border border-line text-muted"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}