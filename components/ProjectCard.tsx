import { ExternalLink, Lock } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import type { Project } from "@/data/portfolio";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="h-full flex flex-col p-6 rounded-xl bg-card border border-line hover:border-accent hover:-translate-y-1 transition-all duration-300">
      {/* Top row: category + links */}
      <div className="flex items-center justify-between text-xs">
        <span className="font-mono text-accent">{project.category}</span>
        <div className="flex items-center gap-3 text-muted">
          {project.client && (
            <span className="flex items-center gap-1"><Lock size={12} /> Client project</span>
          )}
          {project.github && (
            <a href={project.github} target="_blank" aria-label="GitHub" className="hover:text-foreground">
                <FaGithub size={18} />
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" aria-label="Live demo" className="hover:text-foreground">
              <ExternalLink size={18} />
            </a>
          )}
        </div>
      </div>

      <h3 className="text-xl font-bold mt-4">{project.title}</h3>
      <p className="text-sm text-muted">{project.subtitle}</p>
      <p className="mt-4 text-sm">{project.problem}</p>

      <ul className="mt-4 space-y-1.5 text-sm text-muted list-disc pl-5">
        {project.highlights.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>

      {project.metrics.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {project.metrics.map((metric) => (
            <span key={metric} className="text-xs px-2 py-1 rounded-md bg-accent/10 text-accent">
              {metric}
            </span>
          ))}
        </div>
      )}

      {/* Tech stack tags (mt-auto se ye hamesha card ke neeche rahenge) */}
      <div className="mt-auto pt-6 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <span key={tech} className="text-xs font-mono px-2 py-1 rounded-md border border-line text-muted">
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}