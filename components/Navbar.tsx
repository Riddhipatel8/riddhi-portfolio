import ThemeToggle from "./ThemeToggle";

const links = [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  // TODO: Skills aur Contact add karo
];

export default function Navbar() {
  return (
    <nav className="fixed top-0 inset-x-0 z-50 backdrop-blur-md border-b border-line">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* TODO: Left: "RP" gradient mein (Hero wali gradient classes yaad hain?) */}
        <a
          href="#"
          className="text-xl font-bold bg-linear-to-r from-accent to-accent-2 bg-clip-text text-transparent"
        >
          RP
        </a>
        <div className="flex items-center gap-6">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-muted hover:text-foreground transition-colors">
              {link.label}
            </a>
          ))}
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
}