import { motion } from "framer-motion";
import { PROJECTS } from "../data";

export default function FeaturedProject({ onOpenProject }) {
  const featured = PROJECTS[1]; // PRISM

  return (
    <section className="py-20 md:py-28 px-4 md:px-6 lg:px-8 border-t border-charcoal/10 bg-charcoal text-ivory">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-mono text-[10px] md:text-xs text-silver mb-6"
        >
          FEATURED_PROJECT_01
        </motion.div>

        <div className="relative">
          <motion.div
            initial={{ scale: 0.98, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            className="relative border border-silver/40 overflow-hidden min-h-[320px] md:min-h-[480px] bg-gradient-to-br from-charcoal to-charcoal/80 flex items-center justify-center"
          >
            <div className="absolute inset-0 opacity-25"
              style={{
                backgroundImage: 'radial-gradient(circle at 30% 40%, rgba(37,99,235,0.4) 0%, transparent 50%), radial-gradient(circle at 70% 60%, rgba(37,99,235,0.2) 0%, transparent 40%)',
              }}
            ></div>
            <div className="relative z-10 text-center px-6">
              <div className="font-display font-extrabold text-5xl md:text-8xl tracking-super-tight text-white mb-4">
                {featured.name}
              </div>
              <div className="font-mono text-xs md:text-sm text-silver tracking-widest">
                	RBAC MODEL ACCESS MANAGEMENT
              </div>
              <div className="mt-6 flex items-center justify-center gap-3">
                {[0,1,2].map((i) => (
                  <div key={i} className="w-2 h-2 bg-cobalt animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
                ))}
              </div>
            </div>
            <div className="absolute top-4 left-4 font-mono text-[9px] md:text-[10px] text-silver tracking-widest">RESOLUTION: 4K_UHD</div>
            <div className="absolute bottom-4 right-4 font-mono text-[9px] md:text-[10px] text-silver tracking-widest">FPS: 60</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:absolute md:bottom-6 md:right-6 mt-4 md:mt-0 border border-silver/40 bg-ivory text-charcoal shadow-window p-5 md:p-6 max-w-sm"
          >
            <div className="font-mono text-[10px] text-gray-muted mb-4">PROJECT_INFO</div>
            <div className="space-y-2 font-mono text-xs md:text-sm">
              <div className="flex justify-between">
                <span className="text-gray-muted">PROJECT:</span>
                <span className="font-bold">{featured.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-muted">ROLE:</span>
                <span className="font-bold">FULL-STACK DEVELOPMENT</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-muted">YEAR:</span>
                <span className="font-bold">2026</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-muted">STATUS:</span>
                <span className="font-bold text-green-600">COMPLETED</span>
              </div>
            </div>
            <button
              onClick={() => onOpenProject(featured)}
              className="w-full mt-4 border border-charcoal bg-charcoal text-ivory hover:bg-cobalt hover:border-cobalt transition-colors px-4 py-3 font-mono text-[11px] tracking-widest font-bold"
            >
              OPEN PROJECT →
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}