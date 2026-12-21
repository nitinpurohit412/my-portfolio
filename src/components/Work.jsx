import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PROJECTS } from "../data";

export default function Work({ onOpenProject }) {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section id="work" className="py-20 md:py-28 px-4 md:px-6 lg:px-8 border-t border-charcoal/10">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-14 gap-4"
        >
          <div>
            <div className="font-mono text-xs md:text-sm text-gray-muted mb-2">
              /HOME/NITIN/PROJECTS
            </div>
            <h2 className="font-display font-extrabold text-3xl md:text-5xl tracking-tight">
              PROJECT DIRECTORY
            </h2>
          </div>
          <div className="font-mono text-xs text-gray-muted">
            <span className="text-green-500">●</span> 4 ENTRIES FOUND
          </div>
        </motion.div>

        <div className="flex flex-col border-t border-charcoal">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.08 }}
              className="project-row border-b border-charcoal/20 py-5 md:py-6 group relative flex items-center gap-4 md:gap-6"
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => onOpenProject(project)}
            >
              {/* File icon */}
              <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 border border-charcoal bg-white flex items-center justify-center font-mono text-sm md:text-base font-bold">
                <span>{index === 0 ? '✶' : index === 1 ? '⬢' : index === 2 ? '▣' : '◈'}</span>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="font-display font-bold text-lg md:text-2xl tracking-tight">{project.name}</span>
                  <span className="font-mono text-[10px] md:text-xs text-gray-muted hidden sm:inline">{project.id}</span>
                </div>
                <div className="font-mono text-[10px] md:text-xs text-gray-muted mt-1 flex items-center gap-2 flex-wrap">
                  <span>{project.year}</span>
                  <span>·</span>
                  <span>{project.role}</span>
                  <span className="hidden md:inline">·</span>
                  <span className="hidden md:inline">{project.tech.slice(0, 3).join(' / ')}</span>
                </div>
              </div>

              <div className="flex-shrink-0 font-mono text-[9px] md:text-[10px]">
                <span className={`px-2 py-1 border ${
                  project.status === 'COMPLETED' ? 'border-green-500 text-green-600' :
                  project.status === 'LIVE' ? 'border-cobalt text-cobalt' : 'border-gray-400 text-gray-muted'
                }`}>
                  {project.status === 'COMPLETED' ? '● COMPLETE' : project.status === 'LIVE' ? '● LIVE' : '● ARCHIVED'}
                </span>
              </div>

              <ArrowRight className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" size={20} />

              {/* Preview popup */}
              {hoveredId === project.id && (
                <div className="project-preview absolute right-0 top-full mt-2 z-20 w-64 md:w-72 border border-charcoal bg-white shadow-window p-3 hidden lg:block">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 border border-charcoal flex items-center justify-center"
                      style={{ backgroundColor: project.color + '20' }}>
                      <span style={{ color: project.color }}>{project.name[0]}</span>
                    </div>
                    <span className="font-mono text-[10px] font-bold">{project.name}</span>
                  </div>
                  <p className="text-xs text-gray-muted">{project.description.slice(0, 90)}...</p>
                  <div className="mt-2 font-mono text-[9px] text-cobalt">CLICK TO OPEN ▸</div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-4 font-mono text-[10px] md:text-xs text-gray-muted flex items-center gap-2"
        >
          <span className="blink-cursor text-cobalt">▌</span>
          <span>END OF DIRECTORY — {PROJECTS.length} ITEMS</span>
        </motion.div>
      </div>
    </section>
  );
}