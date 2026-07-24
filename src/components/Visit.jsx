import { motion } from "framer-motion";
import { MAPS_URL, PHONE_DISPLAY, PHONE_TEL } from "../data.js";
import { reveal, inView } from "../motion.js";

export default function Visit() {
  return (
    <section className="visit section" id="iletisim">
      <motion.div className="section-head" variants={reveal} {...inView}>
        <p className="eyebrow">BİZE UĞRA</p>
        <p className="counter">05 — 05</p>
      </motion.div>
      <div className="visit-grid">
        <motion.div className="visit-title" variants={reveal} {...inView}>
          <h2>Masanda yerin<br /><em>hazır.</em></h2>
          <motion.a className="button button-dark" href={MAPS_URL} target="_blank" rel="noopener" whileHover={{ y: -3 }}>
            Yol tarifi al <span>↗</span>
          </motion.a>
        </motion.div>
        <motion.div className="details" variants={reveal} {...inView}>
          <div><span>ADRES</span><p>Gençlik Caddesi No: 75A<br />Çankaya / Ankara</p></div>
          <div><span>TELEFON</span><p><a href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a></p></div>
          <div><span>SOSYAL</span><p><a href="https://www.instagram.com/atikahve/" target="_blank" rel="noopener">@atikahve ↗</a></p></div>
          <div><span>SAATLER</span><p>Her gün · 22:30’a kadar</p></div>
        </motion.div>
      </div>
    </section>
  );
}
