import { motion } from "framer-motion";
import { SKILL_BARS, TECH_STACK } from "../data";

export default function Skills() {
  return (
    <section className="py-20 md:py-28 px-4 md:px-6 lg:px-8 border-t border-charcoal/10 bg-white">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-10 md:mb-14"
        >
          <span className="font-mono text-sm text-cobalt">▣</span>
          <h2 className="font-display font-extrabold text-2xl md:text-4xl tracking-tight">SYSTEM_SPECIFICATIONS</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          <div className="space-y-6">
            {SKILL_BARS.map((skill, index) => (
              <motion.div
                key={skill.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex justify-between mb-2">
                  <span className="font-mono text-sm md:text-base font-bold">{skill.label}</span>
                  <span className="font-mono text-[10px] md:text-xs text-gray-muted">[{skill.width}]</span>
                </div>
                <div className="relative h-5 md:h-6 border border-charcoal bg-ivory overflow-hidden">
                  <div className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage: 'repeating-linear-gradient(to right, transparent, transparent 4px, #1A1A1A 4px, #1A1A1A 5px)',
                    }}
                  ></div>
                  <motion.div
                    className="relative h-full border-r border-charcoal bg-charcoal"
                    initial={{ width: 0 }}
                    whileInView={{ width: skill.width }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3 + index * 0.1, ease: 'easeOut' }}
                  >
                    <div className="absolute top-0 right-0 w-1 h-full bg-white/30"></div>
                  </motion.div>
                  {[25, 50, 75].map((notch) => (
                    <div key={notch} className="absolute top-0 h-full w-px bg-charcoal/20" style={{ left: `${notch}%` }} />
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="font-mono text-xs text-gray-muted mb-4">TECH_STACK</h3>
              <div className="flex flex-wrap gap-2">
                {TECH_STACK.map((tech) => (
                  <span key={tech} className="tech-tag text-xs md:text-sm py-1.5 px-3">{tech}</span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="border border-charcoal bg-ivory p-5 md:p-6 font-mono text-[10px] md:text-xs leading-relaxed"
            >
              <div className="text-gray-muted mb-2">// SYSTEM NOTES</div>
              <div>
                &gt; DESIGN ENGINE: <span className="text-cobalt font-bold">ACTIVE</span><br />
                &gt; RENDER PIPELINE: <span className="text-green-600">OPTIMIZED</span><br />
                &gt; CREATIVE MEMORY: <span className="font-bold">84% USED</span><br />
                &gt; INTERACTION LAYER: <span className="text-cobalt font-bold">RESPONSIVE</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}