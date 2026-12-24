
import { useEffect } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";

export default function ProjectWindow({ project, onClose }) {
  useEffect(() => {
    const handleEsc = (e) => e.key === "Escape" && onClose();

    window.addEventListener("keydown", handleEsc);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "auto";
    };
  }, [onClose]);

  return (
    <motion.div
      className="project-window-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="project-window"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ type: "spring", damping: 20, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Title Bar */}
        <div className="os-title-bar flex items-center justify-between bg-charcoal text-white px-4 py-2">
          <div className="flex items-center gap-1.5">
            <span
              className="w-3 h-3 rounded-full bg-red-400 cursor-pointer"
              onClick={onClose}
            ></span>
            <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
            <span className="w-3 h-3 rounded-full bg-green-400"></span>
          </div>

          <span className="text-[9px] tracking-widest">
            {project.id}
          </span>

          <button
            onClick={onClose}
            className="text-white/60 hover:text-white"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-6 md:p-8">
          {/* Project Header */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <h3 className="font-display font-extrabold text-3xl md:text-5xl text-charcoal tracking-tight mb-2">
                {project.name}
              </h3>

              <div className="font-mono text-xs text-gray-muted">
                {project.role} — {project.year}
              </div>
            </div>

            <span className="font-mono text-[10px] px-3 py-1 border border-charcoal bg-ivory">
              {project.status}
            </span>
          </div>

          {/* Project Preview */}
          <div
            className="border border-charcoal h-48 md:h-64 bg-silver/30 mb-6 flex items-center justify-center relative overflow-hidden"
            style={{ backgroundColor: project.color + "15" }}
          >
            <span className="font-display font-extrabold text-6xl md:text-8xl text-charcoal/30 select-none">
              {project.name}
            </span>

            <div className="absolute bottom-3 right-3 font-mono text-[9px] text-gray-muted">
              PREVIEW_RENDER
            </div>
          </div>

          {/* Project Description */}
          <p className="text-base md:text-lg text-charcoal leading-relaxed mb-6">
            {project.description}
          </p>

          {/* Technology Stack */}
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tech.map((tech) => (
              <span key={tech} className="tech-tag">
                {tech}
              </span>
            ))}
          </div>

          {/* Project Links */}
          {(project.live || project.github) && (
            <div className="flex flex-wrap gap-3 mb-8">
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-charcoal bg-charcoal text-ivory hover:bg-cobalt hover:border-cobalt transition-colors px-5 py-3 font-mono text-[11px] tracking-widest"
                >
                  LIVE DEMO ↗
                </a>
              )}

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-charcoal text-charcoal hover:bg-charcoal hover:text-ivory transition-colors px-5 py-3 font-mono text-[11px] tracking-widest"
                >
                  SOURCE CODE ↗
                </a>
              )}
            </div>
          )}

          {/* Footer */}
          <div className="flex items-center justify-between border-t border-charcoal/10 pt-4">
            <span className="font-mono text-[10px] text-gray-muted">
              CASE_STUDY_V1.0
            </span>

            <button
              onClick={onClose}
              className="border border-charcoal bg-charcoal text-ivory hover:bg-cobalt hover:border-cobalt transition-colors px-6 py-2.5 font-mono text-[11px] tracking-widest"
            >
              CLOSE WINDOW
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
