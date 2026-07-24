import { useEffect, useState } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";
import { NAV_LINKS, MAPS_URL } from "../data.js";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 40));

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`}>
      <a className="brand" href="#anasayfa" aria-label="Ati Kahve ana sayfa" onClick={close}>
        <img src="/assets/logo.jpg" alt="" />
        <span>ATI KAHVE</span>
      </a>
      <button
        className={`menu-toggle${open ? " active" : ""}`}
        type="button"
        aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span></span><span></span>
      </button>
      <nav className={`nav${open ? " open" : ""}`} aria-label="Ana menü">
        {NAV_LINKS.map((link) => (
          <a key={link.href} href={link.href} onClick={close}>{link.label}</a>
        ))}
        <a className="nav-cta" href={MAPS_URL} target="_blank" rel="noopener" onClick={close}>
          Yol tarifi <span>↗</span>
        </a>
      </nav>
    </header>
  );
}
