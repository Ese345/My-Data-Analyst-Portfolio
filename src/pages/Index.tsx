import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Certifications from "@/components/Certifications";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <main className="min-h-screen relative overflow-x-hidden text-foreground">
      {/* Modern animated background blobs - responsive */}
      <div aria-hidden="true">
        <div
          className="modern-bg-blob"
          style={{
            top: '-10vh', left: '-10vw', width: '80vw', height: '80vw', maxWidth: '700px', maxHeight: '700px', minWidth: '320px', minHeight: '320px', background: 'radial-gradient(circle at 30% 30%, #1e3a8a 60%, #2563eb 100%)',
          }}
        />
        <div
          className="modern-bg-blob2"
          style={{
            bottom: '-10vh', right: '-10vw', width: '60vw', height: '60vw', maxWidth: '500px', maxHeight: '500px', minWidth: '200px', minHeight: '200px', background: 'radial-gradient(circle at 70% 70%, #64748b 60%, #1e293b 100%)',
          }}
        />
      </div>
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Certifications />
      <Skills />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
