const header = document.querySelector("[data-header]");
const toggle = document.querySelector("[data-menu-toggle]");
const nav = document.querySelector("[data-nav]");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

const setMenu = (open) => {
  nav.classList.toggle("open", open);
  toggle.classList.toggle("active", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Menüyü kapat" : "Menüyü aç");
  document.body.classList.toggle("menu-open", open);
};

toggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

document.querySelectorAll("[data-filter]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-filter]").forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
    const category = button.dataset.filter;
    document.querySelectorAll("[data-category]").forEach(item => {
      item.classList.toggle("is-hidden", category !== "all" && item.dataset.category !== category);
    });
  });
});

const lightbox = document.querySelector("[data-lightbox]");
const lightboxImage = lightbox.querySelector("img");
document.querySelectorAll("[data-gallery-src]").forEach(card => {
  card.addEventListener("click", () => {
    lightboxImage.src = card.dataset.gallerySrc;
    lightbox.showModal();
  });
});
document.querySelector("[data-lightbox-close]").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", event => {
  if (event.target === lightbox) lightbox.close();
});

let ticking = false;
const updateScroll = () => {
  const y = scrollY;
  header.classList.toggle("scrolled", y > 40);
  if (!reducedMotion) {
    document.documentElement.style.setProperty("--hero-y", `${Math.min(y * .12, 85)}px`);
    const experience = document.querySelector(".experience");
    const rect = experience.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height - innerHeight)));
    document.documentElement.style.setProperty("--scene-scale", String(1.12 - progress * .12));
  }
  ticking = false;
};
addEventListener("scroll", () => {
  if (!ticking) {
    requestAnimationFrame(updateScroll);
    ticking = true;
  }
}, { passive: true });
updateScroll();

document.querySelector("[data-year]").textContent = new Date().getFullYear();
