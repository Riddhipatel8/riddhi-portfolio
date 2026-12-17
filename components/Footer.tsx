import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="border-t border-line mt-12">
      <div className="max-w-5xl mx-auto py-6 px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
        <p>© 2026 {profile.name} · Built with Next.js & Tailwind</p>

        <div className="flex items-center gap-4">
          <a href={profile.github} target="_blank" aria-label="GitHub" className="hover:text-accent transition-colors">
            <FaGithub size={18} />
          </a>
          <a href={profile.linkedin} target="_blank" aria-label="LinkedIn" className="hover:text-accent transition-colors">
            <FaLinkedin size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}