import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

export default function Experience() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"]
  });
  const rawScale = useTransform(scrollYProgress, [0, 1], [1.12, 1]);
  const scale = reduced ? 1.12 : rawScale;

  return (
    <section className="experience" id="mekan" ref={ref}>
      <div className="sticky-scene">
        <motion.div className="scene-image" style={{ scale }} />
        <div className="scene-overlay" />
        <div className="scene-copy">
          <p className="eyebrow">MANZARAYA KARŞI</p>
          <h2>Bir fincan.<br />Bir dilim.<br /><em>Biraz huzur.</em></h2>
          <p>Günün ışığı değişirken masandaki kahve aynı özenle hazırlanır.</p>
        </div>
      </div>
    </section>
  );
}
