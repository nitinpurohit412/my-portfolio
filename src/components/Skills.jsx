import { motion } from "framer-motion";
import { SKILL_AREAS, TECH_STACK } from "../data";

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
          <h2 className="font-display font-extrabold text-2xl md:text-4xl tracking-tight">
            SYSTEM_SPECIFICATIONS
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          <div className="space-y-6">
            {SKILL_AREAS.map((skill, index) => (
              <motion.div
                key={skill.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="font-mono text-xs text-cobalt">
                    0{index + 1}
                  </span>

                  <span className="font-mono text-sm md:text-base font-bold">
                    {skill.label}
                  </span>
                </div>

                <p className="text-sm text-gray-muted leading-relaxed pl-7">
                  {skill.description}
                </p>

                <div className="mt-4 h-px bg-charcoal/20" />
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
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-mono text-xs text-gray-muted">
                  TECH_STACK
                </h3>
                <span className="font-mono text-[10px] text-gray-muted">
                  [{String(TECH_STACK.length).padStart(2, "0")} ITEMS]
                </span>
              </div>

             <div className="grid grid-cols-2 lg:grid-cols-3 gap-2">
                {TECH_STACK.map((tech, index) => (
                  <motion.div
                    key={tech}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.25 + index * 0.04 }}
                    className="group flex min-h-11 items-center justify-between gap-2 border border-charcoal/20 bg-ivory px-3 py-2 font-mono transition-all duration-200 hover:-translate-y-0.5 hover:border-cobalt hover:bg-cobalt"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="h-1.5 w-1.5 shrink-0 bg-cobalt transition-colors group-hover:bg-white" />

                      <span className="truncate text-xs md:text-sm text-charcoal transition-colors group-hover:text-white">
                        {tech}
                      </span>
                    </span>

                    <span className="shrink-0 text-[9px] text-gray-muted/60 transition-colors group-hover:text-white/60">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
