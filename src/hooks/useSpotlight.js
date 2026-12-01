import { useEffect } from "react";

// Cursor-follow glow on cards and on the hero background.
export default function useSpotlight() {
  useEffect(() => {
    const move = (e) => {
      const card = e.target.closest && e.target.closest(".card");
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--x", e.clientX - r.left + "px");
        card.style.setProperty("--y", e.clientY - r.top + "px");
      }
      const hero = document.getElementById("hero");
      if (hero) {
        const r = hero.getBoundingClientRect();
        hero.style.setProperty("--mx", e.clientX - r.left + "px");
        hero.style.setProperty("--my", e.clientY - r.top + "px");
      }
    };
    document.addEventListener("pointermove", move);
    return () => document.removeEventListener("pointermove", move);
  }, []);
}
