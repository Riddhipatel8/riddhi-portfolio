import About from "@/components/About";
import Experience from "@/components/Experience";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
export default function Home() {
  return (
    <main>
      <div className="fixed top-4 right-4">
      </div>
      <Navbar />
      <Hero />
      <About />
      <Experience />
    </main>
  );
}