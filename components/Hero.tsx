import { profile } from "@/data/portfolio";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 max-w-5xl mx-auto">
      <p className="text-sm text-muted">Hi, I'm</p>
      <h1 className="text-5xl md:text-7xl font-bold mt-2 bg-linear-to-r from-accent to-accent-2 bg-clip-text text-transparent">
        {profile.name}
      </h1>
      <h2 className="text-2xl mt-3 text-foreground">{profile.role}</h2>
      <p className="mt-4 max-w-xl text-muted">{profile.tagline}</p>
      {/* TODO: Resume button + GitHub/LinkedIn icons */}
    </section>
  );
}