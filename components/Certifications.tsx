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
              {/* TODO: cert.link ho to "Verify" link + ExternalLink icon dikhao
                  (yaad hai ProjectCard mein github wala conditional rendering?) */}
            </div>
          </div>
        ))}
      </div>

      {/* Currently Learning */}
      <h3 className="text-xl font-semibold mt-12 mb-6">📖 Currently Learning</h3>
      {/* TODO: learning.map(...) se cards banao. Har card mein:
          - BookOpen icon
          - name + issuer
          - "In Progress" badge, ek blinking dot ke saath
          - "Expected: {expected}"
          - focus tags (Skills wale tags jaisa style) */}
    </Section>
  );
}