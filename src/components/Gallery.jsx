import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GALLERY } from "../data.js";
import { reveal, stagger, inView } from "../motion.js";

export default function Gallery() {
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (!active) return;
    const onKey = (e) => e.key === "Escape" && setActive(null);
    document.addEventListener("keydown", onKey);
    document.body.classList.add("menu-open");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("menu-open");
    };
  }, [active]);

  return (
    <section className="gallery-section section" id="galeri">
      <motion.div className="section-head" variants={reveal} {...inView}>
        <p className="eyebrow">ATI’DEN KARELER</p>
        <p className="counter">03 — 05</p>
      </motion.div>
      <motion.div className="gallery-title" variants={reveal} {...inView}>
        <h2>Biraz kahve,<br /><em>biraz Ati.</em></h2>
        <p>Tezgâhtan masaya, günün en güzel anları. Fotoğraflara dokunarak yakından bakabilirsin.</p>
      </motion.div>
      <motion.div className="gallery-grid" variants={stagger} {...inView}>
        {GALLERY.map((g) => (
          <motion.button
            key={g.src}
            className={`gallery-card ${g.className}`.trim()}
            type="button"
            variants={reveal}
            onClick={() => setActive(g)}
            aria-label={`${g.alt} — büyüt`}
          >
            <img src={g.src} alt={g.alt} loading="lazy" />
            <span>{g.label}</span>
          </motion.button>
        ))}
      </motion.div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="lightbox-overlay"
            role="dialog"
            aria-modal="true"
            aria-label={active.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              className="lightbox-frame"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button type="button" aria-label="Fotoğrafı kapat" onClick={() => setActive(null)}>×</button>
              <img src={active.src} alt={active.alt} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
