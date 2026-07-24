import { motion } from "framer-motion";
import { reveal, stagger, inView } from "../motion.js";

export default function Story() {
  return (
    <section className="intro section" id="hikaye">
      <motion.div className="section-head" variants={reveal} {...inView}>
        <p className="eyebrow">BİZİM HİKÂYEMİZ</p>
        <p className="counter">01 — 04</p>
      </motion.div>
      <motion.div className="intro-grid" variants={stagger} {...inView}>
        <motion.h2 variants={reveal}>Şehrin ortasında,<br /><em>kendine ait bir an.</em></motion.h2>
        <motion.div className="intro-text" variants={reveal}>
          <p>Ati Kahve; iyi çekirdek, doğru demleme ve samimi bir masanın etrafında kuruldu. Burası aceleye değil, tadını çıkarmaya ayrılmış bir mahalle kahvesi.</p>
          <p>Güne kısa bir mola, uzun bir sohbet ya da Anıtkabir’e karşı gün batımı… Her gelişin başka, hissi hep tanıdık.</p>
          <a className="text-link" href="#mekan">Mekânı keşfet <span>↗</span></a>
        </motion.div>
      </motion.div>
      <motion.div className="quote-card" variants={reveal} {...inView}>
        <div className="quote-image" />
        <blockquote>“Kahve bazen sadece bir içecek değil; günün en güzel bahanesidir.”</blockquote>
      </motion.div>
    </section>
  );
}
