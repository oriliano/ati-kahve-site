import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { PHONE_TEL } from "../data.js";
import { stagger, reveal } from "../motion.js";

export default function Hero() {
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const rawY = useTransform(scrollY, [0, 708], [0, 85], { clamp: true });
  const y = reduced ? 0 : rawY;

  return (
    <section className="hero" id="anasayfa">
      <motion.div className="hero-media" style={{ y, scale: 1.03 }} aria-hidden="true" />
      <div className="hero-shade" aria-hidden="true" />
      <motion.div
        className="hero-copy"
        variants={stagger}
        initial="hidden"
        animate="visible"
      >
        <motion.p className="eyebrow hero-kicker" variants={reveal}><span></span> ANITTEPE · ANKARA</motion.p>
        <motion.h1 variants={reveal}>Kahvenin en güzel <em>hâli.</em></motion.h1>
        <motion.p className="hero-lead" variants={reveal}>
          Anıtkabir manzarasına karşı, iyi kahve ve taze lezzetlerle günün ritmini yavaşlat.
        </motion.p>
        <motion.div className="hero-actions" variants={reveal}>
          <motion.a className="button button-light" href="#menu" whileHover={{ y: -3 }}>
            Menüyü keşfet <span>↓</span>
          </motion.a>
          <motion.a className="button button-ghost" href={`tel:${PHONE_TEL}`} whileHover={{ y: -3 }}>
            Masa için ara
          </motion.a>
        </motion.div>
      </motion.div>
      <div className="hero-meta">
        <div><strong>4.9</strong><span>Misafir puanı</span></div>
        <div><strong>75A</strong><span>Gençlik Caddesi</span></div>
        <div><strong>22:30</strong><span>Kapanış</span></div>
      </div>
      <a className="scroll-cue" href="#hikaye" aria-label="Aşağı kaydır"><span></span> Kaydır</a>
    </section>
  );
}
