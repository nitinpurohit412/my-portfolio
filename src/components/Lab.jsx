import { motion } from "framer-motion";
import { EXPERIMENTS } from "../data";

export default function Lab() {
  return (
    <section id="lab" className="py-20 md:py-28 px-4 md:px-6 lg:px-8 border-t border-charcoal/10">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10 md:mb-14"
        >
          <div className="font-mono text-xs md:text-sm text-gray-muted mb-2">/EXPERIMENTS</div>
          <h2 className="font-display font-extrabold text-3xl md:text-5xl tracking-tight">
            THINGS I BUILT<br />BECAUSE I COULD.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {EXPERIMENTS.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.06 }}
              className="exp-card p-5 md:p-6 h-full flex flex-col border border-charcoal bg-white/60"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="font-mono text-[10px] text-gray-muted">EX_{exp.id}</span>
                <span className="text-2xl md:text-3xl select-none"
                  style={{ animation: index % 2 === 0 ? 'floatShape 2.5s ease-in-out infinite' : 'pixelShift 1.5s ease-in-out infinite' }}
                >
                  {exp.emoji}
                </span>
              </div>
              <h3 className="font-display font-bold text-lg md:text-xl mb-2"
                style={{ animation: index === 2 ? 'distortText 2s ease-in-out infinite' : 'none' }}
              >
                {exp.title}
              </h3>
              <p className="text-sm text-gray-muted leading-relaxed mb-3">{exp.desc}</p>
              <div className="mt-auto flex items-center gap-3">
                <div className="w-full h-1.5 border border-charcoal bg-white overflow-hidden">
                  <div className="h-full bg-cobalt"
                    style={{
                      width: `${35 + index * 10}%`,
                      animation: `loadFill ${2 + index * 0.4}s ease-in-out infinite alternate`,
                    }}
                  />
                </div>
                <span className="font-mono text-[9px] text-gray-muted whitespace-nowrap">{35 + index * 10}%</span>
              </div>
              {index === 3 && (
                <div className="mt-3 font-mono text-[9px] text-cobalt blink-cursor">RUNNING...</div>
              )}
              {index === 5 && (
                <div className="mt-3 font-mono text-[9px] text-gray-muted overflow-hidden h-4">
                  <div className="scroll-number" style={{ animation: 'scrollNumber 3s linear infinite' }}>
                    <div>RANDOM: {Math.floor(Math.random() * 9999)}</div>
                    <div>RANDOM: {Math.floor(Math.random() * 9999)}</div>
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}