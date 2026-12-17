import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import Section from "./Section";
import ContactForm from "./ContactForm";
import { profile } from "@/data/portfolio";

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h3 className="text-2xl font-semibold">Let&apos;s build something intelligent together 🤖</h3>
          <p className="mt-4 text-muted">
            I&apos;m open to AI Engineer and Forward Deployed Engineer roles, freelance projects and
            collaborations. Whether it&apos;s a RAG system, an AI agent or just a chat about LLMs, my
            inbox is open!
          </p>

          <div className="mt-8 space-y-4">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-3 text-muted hover:text-accent transition-colors"
            >
              <Mail size={20} /> {profile.email}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              className="flex items-center gap-3 text-muted hover:text-accent transition-colors"
            >
              <FaLinkedin size={20} /> LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              className="flex items-center gap-3 text-muted hover:text-accent transition-colors"
            >
              <FaGithub size={20} /> GitHub
            </a>
          </div>
        </div>

        <ContactForm />
      </div>
    </Section>
  );
}