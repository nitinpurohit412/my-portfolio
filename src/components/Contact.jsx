import { motion } from "framer-motion";
import { YOUR_EMAIL, YOUR_LOCATION, YOUR_SOCIALS } from "../data";
import { useState } from "react";

export default function Contact() {
  const [hovered, setHovered] = useState(false);

  const handleClickEmail = (e, subject = "") => {
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    if (isMobile) {
      window.location.href = `mailto:${YOUR_EMAIL}?subject=${encodeURIComponent(subject)}`;
    } else {
      window.open(
        `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(YOUR_EMAIL)}&su=${encodeURIComponent(subject)}`,
        "_blank",
        "noopener,noreferrer",
      );
    }
  };

  return (
    <section
      id="contact"
      className="py-20 md:py-32 px-4 md:px-6 lg:px-8 border-t border-charcoal/10 bg-charcoal text-ivory"
    >
      <div className="max-w-[1000px] mx-auto text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="font-mono text-[10px] md:text-xs text-silver mb-6"
        >
          SYSTEM SHUTDOWN SEQUENCE
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-display font-extrabold text-5xl md:text-7xl lg:text-8xl tracking-super-tight leading-tight mb-8 md:mb-12"
        >
          READY TO
          <br />
          START
          <br />
          SOMETHING<span className="text-cobalt">?</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 mb-10 md:mb-14 font-mono text-xs md:text-sm"
        >
          <div className="text-left">
            <div className="text-gray-muted text-[10px] mb-1">EMAIL:</div>
            <a
              href={`mailto:${YOUR_EMAIL}`}
              onClick={(e) => handleClickEmail(e)}
              className="text-ivory hover:text-cobalt font-bold"
            >
              {YOUR_EMAIL}
            </a>
          </div>
          <div className="text-left">
            <div className="text-gray-muted text-[10px] mb-1">LOCATION:</div>
            <span className="font-bold">{YOUR_LOCATION}</span>
          </div>
          <div className="text-left">
            <div className="text-gray-muted text-[10px] mb-1">SOCIAL:</div>
            <div className="flex gap-3">
              {YOUR_SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  className="hover:text-cobalt border-b border-ivory/30 hover:border-cobalt"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className={`magnetic-btn inline-flex items-center gap-3 border-2 px-8 md:px-12 py-4 md:py-5 font-mono text-sm md:text-base tracking-widest font-bold transition-all duration-200 ${
            hovered
              ? "bg-cobalt border-cobalt text-white shadow-pixel-lg scale-105"
              : "bg-ivory border-ivory text-charcoal hover:bg-cobalt hover:border-cobalt hover:text-white"
          }`}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onClick={(e) => handleClickEmail(e, "Project Enquiry")}
        >
          <span className={hovered ? "animate-spin" : ""}>▶</span>[
          START_PROJECT.exe ]
        </motion.button>
        <div className="mt-4 font-mono text-[9px] text-silver">
          {hovered ? "ACTIVATING..." : "CLICK TO RUN"}
        </div>
      </div>
    </section>
  );
}
