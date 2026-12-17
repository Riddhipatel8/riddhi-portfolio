"use client";

import { useState } from "react";
import { Send } from "lucide-react";

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); // page reload hone se roko
    setStatus("sending");

    const form = e.currentTarget;
    const data = new FormData(form);
    data.append("access_key", process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? "");
    data.append("subject", "New message from your portfolio");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const json = await res.json();

      if (json.success) {
        setStatus("success");
        form.reset(); // fields khaali karo
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const inputClass =
    "w-full px-4 py-2.5 rounded-lg bg-card border border-line focus:border-accent outline-none transition-colors";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Spam bots ke liye chhupa hua jaal 🪤 */}
      <input type="checkbox" name="botcheck" className="hidden" />

      <input name="name" required placeholder="Your name" className={inputClass} />
      <input name="email" type="email" required placeholder="Your email" className={inputClass} />
      <textarea name="message" required rows={5} placeholder="Your message" className={inputClass} />

      <button
        type="submit"
        disabled={status === "sending"}
        className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-linear-to-r from-accent to-accent-2 text-white font-medium disabled:opacity-60"
      >
        <Send size={16} />
        {status === "sending" ? "Sending..." : "Send Message"}
      </button>

      {status === "success" && (
        <p className="text-sm text-green-500">✅ Thanks! I&apos;ll get back to you soon.</p>
      )}
      {status === "error" && (
        <p className="text-sm text-red-500">❌ Something went wrong. Please email me directly.</p>
      )}
    </form>
  );
}