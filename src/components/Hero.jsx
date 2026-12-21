import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { YOUR_LOCATION } from "../data";

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [windowPos, setWindowPos] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const windowStart = useRef({ x: 0, y: 0 });
  const heroRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const rect = heroRef.current?.getBoundingClientRect();
      if (!rect) return;
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      setMousePos({ x, y });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleWindowDragStart = (e) => {
    setDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY };
    windowStart.current = windowPos;
    e.preventDefault();
  };

  useEffect(() => {
    const handleMove = (e) => {
      if (!dragging) return;
      const dx = e.clientX - dragStart.current.x;
      const dy = e.clientY - dragStart.current.y;
      setWindowPos({ x: windowStart.current.x + dx, y: windowStart.current.y + dy });
    };
    const handleUp = () => setDragging(false);
    if (dragging) {
      window.addEventListener("mousemove", handleMove);
      window.addEventListener("mouseup", handleUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseup", handleUp);
    };
  }, [dragging]);

  const parallaxX = mousePos.x * -20;
  const parallaxY = mousePos.y * -12;
  const parallaxX2 = mousePos.x * -35;
  const parallaxY2 = mousePos.y * -20;

  return (
    <section ref={heroRef} className="relative min-h-screen flex flex-col justify-center pt-24 md:pt-20 pb-12 px-4 md:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{
          backgroundImage: 'linear-gradient(to right, #1A1A1A 1px, transparent 1px), linear-gradient(to bottom, #1A1A1A 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      ></div>

      <div className="max-w-[1400px] mx-auto w-full relative z-10">
        {/* Technical labels */}
        <div className="hidden -top-6 left-0 md:block font-mono text-[10px] md:text-xs text-gray-muted"
          style={{ transform: `translate(${parallaxX * 0.3}px, ${parallaxY * 0.3}px)` }}>
          [ FULL-STACK DEVELOPER ]
        </div>
        <div className="hidden md:block absolute top-12 right-0 md:right-8 font-mono text-[10px] md:text-xs text-gray-muted"
          style={{ transform: `translate(${parallaxX2 * 0.3}px, ${parallaxY2 * 0.3}px)` }}>
          [ JAVASCRIPT / REACT / NODE.JS / MONGODB ]
        </div>
        <div className="absolute bottom-16 left-0 md:left-12 font-mono text-[10px] md:text-xs text-gray-muted"
          style={{ transform: `translate(${parallaxX * 0.25}px, ${parallaxY * 0.25}px)` }}>
          [ BASED IN {YOUR_LOCATION} ]
        </div>
        <div className="hidden md:block absolute bottom-20 right-4 md:right-16 font-mono text-[10px] md:text-xs text-gray-muted"
          style={{ transform: `translate(${parallaxX2 * 0.25}px, ${parallaxY2 * 0.25}px)` }}>
          [ BUILD 2026.08 ]
        </div>

        {/* Main headline */}
        <h1 className="font-display font-extrabold text-[clamp(3.5rem,10vw,8rem)] leading-[0.95] tracking-super-tight text-charcoal select-none">
          <motion.span
            className="block"
            style={{ transform: `translate(${parallaxX}px, ${parallaxY}px)` }}
          >
            BUILDING
          </motion.span>
          <motion.span
            className="block"
            style={{ transform: `translate(${parallaxX2}px, ${parallaxY2}px)` }}
          >
            DIGITAL
          </motion.span>
          <motion.span
            className="block text-cobalt"
            style={{ transform: `translate(${parallaxX * 0.6}px, ${parallaxY * 0.6}px)` }}
          >
            PRODUCTS.
          </motion.span>
        </h1>

        {/* Bottom row */}
        <div className="mt-10 md:mt-14 flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
          <div className="font-mono text-[10px] md:text-xs text-charcoal">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-gray-muted">LOADING CREATIVITY</span>
              <span className="text-cobalt font-bold">100%</span>
            </div>
            <div className="w-48 md:w-64 h-2 border border-charcoal bg-white overflow-hidden">
              <div className="loading-bar h-full bg-cobalt" style={{ animationDelay: '0.5s' }}></div>
            </div>
            <div className="mt-1.5 text-gray-muted text-[9px]">
              <span className="blink-cursor">▌</span> SYSTEM READY
            </div>
          </div>

          {/* Draggable window */}
          <div
            className="relative w-[260px] md:w-[280px] border border-charcoal bg-white shadow-window select-none"
            style={{
              transform: `translate(${windowPos.x}px, ${windowPos.y}px)`,
              cursor: dragging ? 'grabbing' : 'grab',
              transition: dragging ? 'none' : 'transform 0.15s ease',
            }}
            onMouseDown={handleWindowDragStart}
          >
            <div className="os-title-bar flex items-center justify-between bg-charcoal text-white px-3 py-2">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-400 border border-white/30"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 border border-white/30"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-green-400 border border-white/30"></span>
              </div>
              <span className="text-[9px] tracking-widest">WELCOME.PORTFOLIO</span>
            </div>
            <div className="p-4">
              <p className="font-mono text-[10px] text-gray-muted mb-3">HELLO, HUMAN.</p>
              <p className="font-sans text-sm font-medium text-charcoal mb-4">WELCOME TO MY PORTFOLIO.</p>
              <button
                onClick={() => document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full border border-charcoal bg-ivory hover:bg-cobalt hover:text-white transition-colors px-4 py-2.5 font-mono text-[10px] tracking-widest font-bold"
              >
                [ ENTER EXPERIENCE → ]
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none">
        <span className="font-mono text-[9px] text-gray-muted">SCROLL</span>
        <div className="w-px h-8 bg-charcoal/30 relative overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 w-full h-1/2 bg-cobalt"
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 1.2, repeat: Infinity }}
          />
        </div>
      </div>
    </section>
  );
}