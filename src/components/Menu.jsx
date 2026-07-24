import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FILTERS, MENU_ITEMS } from "../data.js";
import { reveal, inView } from "../motion.js";

export default function Menu() {
  const [active, setActive] = useState("all");
  const items = MENU_ITEMS.filter((i) => active === "all" || i.category === active);

  return (
    <section className="menu-section section" id="menu">
      <motion.div className="section-head" variants={reveal} {...inView}>
        <p className="eyebrow">ATI’DEN SEÇMELER</p>
        <p className="counter">02 — 04</p>
      </motion.div>
      <motion.div className="menu-title-row" variants={reveal} {...inView}>
        <h2>Bugün neye<br /><em>keyfin var?</em></h2>
        <div className="filters" role="group" aria-label="Menü kategorileri">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              className={`filter${active === f.id ? " active" : ""}`}
              onClick={() => setActive(f.id)}
              aria-pressed={active === f.id}
            >
              {f.label}
            </button>
          ))}
        </div>
      </motion.div>
      <motion.div className="menu-list" layout>
        <AnimatePresence mode="popLayout" initial={false}>
          {items.map((item) => (
            <motion.article
              key={item.name}
              className="menu-item"
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <span className="item-no">{item.no}</span>
              <div><h3>{item.name}</h3><p>{item.desc}</p></div>
              <span className="item-mark">{item.mark}</span>
              <span className="price">₺—</span>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
      <motion.p className="menu-note" variants={reveal} {...inView}>
        Fiyat ve stok bilgisi için ekibimize ulaşabilirsin.
      </motion.p>
    </section>
  );
}
