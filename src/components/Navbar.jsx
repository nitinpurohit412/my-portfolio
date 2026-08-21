import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "WORK", href: "#work" },
  { label: "ABOUT", href: "#about" },
  { label: "LAB", href: "#lab" },
  { label: "CONTACT", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`system-toolbar fixed top-0 left-0 right-0 z-[9000] backdrop-blur-sm bg-ivory/90 border-b border-charcoal transition-shadow ${
        scrolled ? "shadow-md" : ""
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 lg:px-8 flex items-center justify-between h-14 md:h-16">
        <a href="#top" className="flex items-center gap-2 flex-shrink-0">
          <span className="font-display font-extrabold text-lg md:text-xl tracking-super-tight text-charcoal">
            NITIN<span className="text-cobalt">.</span>OS
          </span>
          <span className="hidden sm:inline-block text-[10px] font-mono text-gray-muted">v1.0.0</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="nav-link font-mono text-xs tracking-widest text-charcoal hover:text-cobalt relative"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-2 font-mono text-[10px] text-charcoal">
          <span className="relative flex h-2 w-2">
            <span className="status-dot-pulse absolute inline-flex h-full w-full rounded-full bg-green-500"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500 border border-charcoal"></span>
          </span>
          <span className="text-gray-muted">SYSTEM —</span>
          <span className="font-semibold">ONLINE</span>
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 border border-charcoal bg-white hover:bg-cobalt hover:text-white transition-colors"
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden border-t border-charcoal bg-ivory/95 px-4 py-4 flex flex-col gap-3"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="font-mono text-sm tracking-widest text-charcoal hover:text-cobalt py-2 border-b border-charcoal/10"
            >
              {link.label}
            </a>
          ))}
          <div className="font-mono text-[10px] text-gray-muted">SYSTEM — ONLINE ●</div>
        </motion.div>
      )}
    </nav>
  );
}