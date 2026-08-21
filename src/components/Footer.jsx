import { YOUR_NAME } from "../data";

export default function Footer() {
  return (
    <footer className="py-8 px-4 md:px-6 lg:px-8 border-t border-charcoal/10 bg-charcoal text-silver">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-mono text-[9px] md:text-[10px] tracking-widest flex items-center gap-4 flex-wrap justify-center md:justify-start">
          <span>SYSTEM STATUS: <span className="text-green-400">ONLINE</span> <span className="status-dot-pulse inline-block w-1.5 h-1.5 bg-green-400 rounded-full ml-1"></span></span>
          <span>MEMORY: 84%</span>
          <span>DESIGN ENGINE: <span className="text-cobalt-light">ACTIVE</span></span>
        </div>
        <div className="font-mono text-[9px] md:text-[10px] tracking-widest flex items-center gap-4 flex-wrap justify-center">
          <span>© 2026 {YOUR_NAME}</span>
          <span>VERSION 1.0.0</span>
          <span className="text-gray-500">BUILD 2026.08</span>
        </div>
      </div>
    </footer>
  );
}