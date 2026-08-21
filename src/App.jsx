import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Work from "./components/Work";
import FeaturedProject from "./components/FeaturedProject";
import Lab from "./components/Lab";
import Skills from "./components/Skills";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ProjectWindow from "./components/ProjectWindow";
import useCustomCursor from "./hooks/useCustomCursor";

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Custom cursor
  useCustomCursor();

  const handleOpenProject = (project) => setSelectedProject(project);
  const handleCloseProject = useCallback(() => setSelectedProject(null), []);

  return (
    <div className="min-h-screen bg-ivory text-charcoal scanlines">
      {/* Scroll progress bar */}
      <div
        className="fixed top-0 left-0 h-[3px] bg-cobalt z-[9999]"
        style={{ width: `${scrollProgress}%` }}
      />
      {/* Custom cursor elements */}
      <div id="cursor-dot" className="hidden md:block" />
      <div id="cursor-ring" className="hidden md:block" />

      <Navbar />

      <main>
        <Hero />
        <About />
        <Work onOpenProject={handleOpenProject} />
        <FeaturedProject onOpenProject={handleOpenProject} />
        <Lab />
        <Skills />
        <Services />
        <Contact />
      </main>

      <Footer />

      <AnimatePresence>
        {selectedProject && (
          <ProjectWindow project={selectedProject} onClose={handleCloseProject} />
        )}
      </AnimatePresence>
    </div>
  );
}