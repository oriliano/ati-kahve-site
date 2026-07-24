import { motion } from "framer-motion";
import { MAPS_URL, PHONE_DISPLAY, PHONE_TEL } from "../data.js";
import { reveal, inView } from "../motion.js";

export default function Location() {
  return (
    <section className="location-section section" aria-labelledby="location-title">
      <motion.div className="section-head" variants={reveal} {...inView}>
        <p className="eyebrow">HARİTA & YORUMLAR</p>
        <p className="counter">04 — 05</p>
      </motion.div>
      <div className="location-grid">
        <motion.div className="location-copy" variants={reveal} {...inView}>
          <p className="rating"><strong>4.9</strong><span>★★★★★<small>Google misafir puanı</small></span></p>
          <h2 id="location-title">Anıtkabir’in<br /><em>hemen karşısı.</em></h2>
          <p>Gençlik Caddesi 75A, Çankaya. Haritadan rotanı oluştur veya misafir yorumlarının tamamını Google’da incele.</p>
          <div className="location-actions">
            <motion.a className="button button-dark" href={MAPS_URL} target="_blank" rel="noopener" whileHover={{ y: -3 }}>
              Google yorumları <span>↗</span>
            </motion.a>
            <a className="text-link" href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a>
          </div>
        </motion.div>
        <motion.div className="map-frame" variants={reveal} {...inView}>
          <iframe
            title="Ati Kahve Google Maps konumu"
            src="https://www.google.com/maps?q=Ati%20Kahve%20Gen%C3%A7lik%20Caddesi%2075A%20Ankara&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </motion.div>
      </div>
    </section>
  );
}
