import { Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { profile } from "@/data/portfolio";

const iconLink =
  "p-2.5 rounded-lg border border-line text-muted hover:text-foreground hover:border-accent transition-colors";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 max-w-5xl mx-auto">
      <p className="text-sm text-muted">Hi, I&apos;m</p>
      <h1 className="text-5xl md:text-7xl font-bold mt-2 bg-linear-to-r from-accent to-accent-2 bg-clip-text text-transparent">
        {profile.name}
      </h1>
      <h2 className="text-2xl mt-3 text-foreground">{profile.role}</h2>
      <p className="mt-4 max-w-xl text-muted">{profile.tagline}</p>

      <div className="flex items-center gap-4 mt-8">
        <a
          href={profile.resumeUrl}
          download
          className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-linear-to-r from-accent to-accent-2 text-white font-medium hover:opacity-90 transition-opacity"
        >
          <Download size={18} /> Resume
        </a>
        <a href={profile.github} target="_blank" aria-label="GitHub" className={iconLink}>
          <FaGithub size={20} />
        </a>
        <a href={profile.linkedin} target="_blank" aria-label="LinkedIn" className={iconLink}>
          <FaLinkedin size={20} />
        </a>
      </div>
    </section>
  );
}
