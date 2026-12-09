/* ============================================================
   SITE CONFIG — edit links here
   ============================================================ */
const CONFIG = {
  // TODO: replace with the real e-commerce store URLs
  shopUAE: "https://uae.thebakerandco.com",
  shopIndia: "https://in.thebakerandco.com",

  whatsapp: "971504203525", // 050 420 3525 (UAE), international format, no "+"
  email: "Hello@thebakerandco.com",

  instagram: [
    { name: "@thebakerandco.ae", label: "United Arab Emirates", url: "https://www.instagram.com/thebakerandco.ae" },
    { name: "@thebakerandco.in", label: "India", url: "https://www.instagram.com/thebakerandco.in" },
  ],

  locations: [
    { name: "The Baker & Co — Dubai", label: "Mirdif 25, Dubai, UAE", url: "https://maps.app.goo.gl/HUmtFVAy39C1VtM47" },
    // TODO: swap for the exact Google Maps link of the Calicut store
    { name: "The Baker & Co — Calicut", label: "Kozhikode, Kerala, India", url: "https://www.google.com/maps/search/?api=1&query=The+Baker+%26+Co+Calicut" },
  ],
};

/* ============================================================ */

const arrow = '<svg viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8"/></svg>';
const renderList = (el, items) => {
  el.innerHTML = items
    .map(
      (i) => `<li><a href="${i.url}" target="_blank" rel="noopener">
        <div><strong>${i.name}</strong><span>${i.label}</span></div>${arrow}</a></li>`
    )
    .join("");
};

document.getElementById("shop-uae").href = CONFIG.shopUAE;
document.getElementById("shop-in").href = CONFIG.shopIndia;
document.getElementById("dock-whatsapp").href = `https://wa.me/${CONFIG.whatsapp}`;
document.getElementById("dock-mail").href = `mailto:${CONFIG.email}`;
renderList(document.getElementById("locations-list"), CONFIG.locations);
renderList(document.getElementById("instagram-list"), CONFIG.instagram);

/* ---------- Background slideshow ---------- */
const slides = document.querySelectorAll(".bg__slide");
let current = 0;
if (slides.length > 1 && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  setInterval(() => {
    slides[current].classList.remove("is-active");
    current = (current + 1) % slides.length;
    slides[current].classList.add("is-active");
  }, 7000);
}

/* ---------- Modals ---------- */
let lastFocus = null;
const openModal = (id) => {
  const m = document.getElementById(`modal-${id}`);
  if (!m) return;
  lastFocus = document.activeElement;
  m.hidden = false;
  requestAnimationFrame(() => m.classList.add("is-open"));
  m.querySelector(".modal__close").focus();
};
const closeModal = (m) => {
  m.classList.remove("is-open");
  setTimeout(() => (m.hidden = true), 300);
  lastFocus && lastFocus.focus();
};

document.querySelectorAll("[data-open]").forEach((b) =>
  b.addEventListener("click", () => openModal(b.dataset.open))
);
document.querySelectorAll(".modal").forEach((m) => {
  m.addEventListener("click", (e) => {
    if (e.target === m || e.target.closest(".modal__close")) closeModal(m);
  });
});
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  document.querySelectorAll(".modal.is-open").forEach(closeModal);
});
