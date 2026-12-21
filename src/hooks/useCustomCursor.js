import { useEffect } from "react";

export default function useCustomCursor() {
  useEffect(() => {
    if (window.innerWidth <= 768) return;

    const dot = document.getElementById("cursor-dot");
    const ring = document.getElementById("cursor-ring");

    if (!dot || !ring) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId;

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

    dot.style.left = mouseX + "px";
dot.style.top = mouseY + "px";

      const target = e.target;

      const interactive =
        target instanceof Element &&
        target.closest(
          "a, button, .project-row, .module-item, .tech-tag, .magnetic-btn, .exp-card"
        );

      if (interactive) {
        dot.classList.add("hovering");
        ring.classList.add("hovering");
      } else {
        dot.classList.remove("hovering");
        ring.classList.remove("hovering");
      }
    };

    const handleMouseDown = () => {
      ring.classList.add("clicking");
    };

    const handleMouseUp = () => {
      ring.classList.remove("clicking");
    };

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.12;
      ringY += (mouseY - ringY) * 0.12;

      ring.style.left = ringX + "px";
ring.style.top = ringY + "px";

      rafId = requestAnimationFrame(animateRing);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    animateRing();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);

      cancelAnimationFrame(rafId);
    };
  }, []);
}