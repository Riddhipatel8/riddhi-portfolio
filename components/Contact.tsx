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

          {/* TODO: 3 links (email, LinkedIn, GitHub), ek ke neeche ek
              - email ka href: `mailto:${profile.email}`
              - har link: icon + text, "flex items-center gap-3 text-muted hover:text-accent"
              - wrapper: "mt-8 space-y-4" */}
        </div>

        <ContactForm />
      </div>
    </Section>
  );
}