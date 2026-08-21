import { useState } from "react";
import { motion } from "framer-motion";
import { MODULES } from "../data";

export default function Services() {
  const [activeId, setActiveId] = useState(null);

  return (
    <section className="py-20 md:py-28 px-4 md:px-6 lg:px-8 border-t border-charcoal/10">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 md:mb-14"
        >
          <div className="font-mono text-xs md:text-sm text-gray-muted mb-2">AVAILABLE_MODULES</div>
          <h2 className="font-display font-extrabold text-3xl md:text-5xl tracking-tight">WHAT I DO</h2>
        </motion.div>

        <div className="flex flex-col">
          {MODULES.map((module, index) => (
            <motion.div
              key={module.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07 }}
              className={`module-item border-b border-charcoal/20 py-5 md:py-7 cursor-pointer ${
                activeId === module.id ? 'active' : ''
              }`}
              onMouseEnter={() => setActiveId(module.id)}
              onMouseLeave={() => setActiveId(null)}
              onClick={() => setActiveId(activeId === module.id ? null : module.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 md:gap-6">
                  <span className="font-mono text-sm md:text-lg font-bold text-cobalt">[{module.id}]</span>
                  <span className="font-display font-bold text-xl md:text-3xl tracking-tight">{module.title}</span>
                </div>
                <span className={`font-mono text-lg md:text-2xl transition-transform duration-300 ${
                  activeId === module.id ? 'rotate-45 text-cobalt' : ''
                }`}>+</span>
              </div>
              <div className="module-description pl-10 md:pl-14 pr-8">
                <p className="font-sans text-sm md:text-base text-gray-muted leading-relaxed pt-3">{module.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}