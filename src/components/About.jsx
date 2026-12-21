import { motion } from "framer-motion";
import { YOUR_NAME, YOUR_ROLE, YOUR_LOCATION } from "../data";

export default function About() {
  return (
    <section id="about" className="py-20 md:py-28 px-4 md:px-6 lg:px-8 border-t border-charcoal/10">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="flex items-center gap-3 mb-10 md:mb-16"
        >
          <span className="font-mono text-sm text-cobalt">$</span>
          <h2 className="font-display font-extrabold text-2xl md:text-4xl tracking-tight">
            USER_PROFILE<span className="text-cobalt">.exe</span>
          </h2>
          <span className="blink-cursor text-cobalt text-xl">▌</span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Profile data */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2 border border-charcoal bg-white shadow-pixel p-6 md:p-8"
          >
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-charcoal/10">
              <span className="font-mono text-[10px] text-gray-muted">PROFILE DATA</span>
              <span className="font-mono text-[10px] text-green-600">● ACTIVE</span>
            </div>
            <div className="mb-6 p-3 border border-charcoal bg-ivory inline-block">
              <div className="w-32 h-32 border border-charcoal bg-silver flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(26,26,26,0.08) 3px, rgba(26,26,26,0.08) 6px)',
                  }}
                ></div>
                <div className="text-center z-10">
                  <div className="text-4xl mb-2">👤</div>
                  <div className="font-mono text-[8px] text-gray-muted">ID_SCAN_2026</div>
                </div>
              </div>
            </div>
            <div className="space-y-3 font-mono text-xs md:text-sm">
              <div className="flex justify-between border-b border-charcoal/5 pb-2">
                <span className="text-gray-muted">NAME:</span>
                <span className="font-bold">{YOUR_NAME}</span>
              </div>
              <div className="flex justify-between border-b border-charcoal/5 pb-2">
                <span className="text-gray-muted">ROLE:</span>
                <span className="font-bold">{YOUR_ROLE}</span>
              </div>
              <div className="flex justify-between border-b border-charcoal/5 pb-2">
                <span className="text-gray-muted">LOCATION:</span>
                <span className="font-bold">{YOUR_LOCATION}</span>
              </div>
              <div className="flex justify-between border-b border-charcoal/5 pb-2">
                <span className="text-gray-muted">SPECIALTY:</span>
                <span className="font-bold text-cobalt">FULL-STACK WEB DEVELOPMENT</span>
              </div>
              <div className="flex justify-between border-b border-charcoal/5 pb-2">
                <span className="text-gray-muted">STATUS:</span>
                <span className="font-bold text-green-600">OPEN TO OPPORTUNITIES</span>
              </div>
              <div className="flex justify-between pb-2">
                <span className="text-gray-muted">CURRENTLY:</span>
                <span className="font-bold">BUILDING WEB APPLICATIONS</span>
              </div>
            </div>
          </motion.div>

          {/* Editorial text */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: 0.2 }}
            >
              <p className="font-sans text-lg md:text-xl lg:text-2xl leading-relaxed max-w-xl">
                  I'm a full-stack developer passionate about building useful digital products through clean code, thoughtful design, and modern web technologies.
              </p>
              <p className="text-base md:text-lg text-gray-muted mt-4 max-w-xl">
                  I work across the frontend and backend, turning ideas into responsive interfaces, scalable APIs, and functional web applications. I enjoy solving technical problems, exploring new technologies, and building products that create meaningful experiences.
              </p>
            </motion.div>

            <motion.blockquote
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: 0.3 }}
              className="border-l-4 border-cobalt pl-5 md:pl-8 py-2"
            >
              <p className="font-display font-extrabold text-2xl md:text-4xl lg:text-5xl tracking-tight leading-tight">
                "I believe great software is built where thoughtful engineering meets meaningful user experiences."
              </p>
            </motion.blockquote>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap gap-2"
            >
              {["JAVASCRIPT #REACT #NODEJS #MONGODB #FULLSTACK #BUILDING"].map((tag) => (
                <span key={tag} className="tech-tag">#{tag}</span>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}