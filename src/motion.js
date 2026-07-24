// Shared Framer Motion presets — a single rhythm across the whole site.
const EASE = [0.2, 0.7, 0.2, 1];

// Section head / single-element reveal on scroll.
export const reveal = {
  hidden: { opacity: 0, y: 45 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: EASE }
  }
};

// Parent that staggers its children as they enter.
export const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 }
  }
};

// Props applied to scroll-triggered blocks. Reused everywhere for consistency.
export const inView = {
  initial: "hidden",
  whileInView: "visible",
  viewport: { once: true, amount: 0.18 }
};
