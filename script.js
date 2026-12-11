/* ============================================================
   SITE CONFIG — edit links here
   ============================================================ */
const CONFIG = {
  // TODO: replace with the real e-commerce store URLs
  shopUAE: "https://thebakerandco.ae",
  shopIndia: "https://thebakerandco.in",

  whatsapp: [
    { name: "+971 50 420 3525", label: "United Arab Emirates", url: "https://wa.me/971504203525" },
    { name: "+91 75609 00800", label: "India", url: "https://wa.me/917560900800" },
  ],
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

document.querySelectorAll('[data-shop="uae"]').forEach((el) => (el.href = CONFIG.shopUAE));
document.querySelectorAll('[data-shop="in"]').forEach((el) => (el.href = CONFIG.shopIndia));
document.getElementById("dock-mail").href = `mailto:${CONFIG.email}`;
renderList(document.getElementById("whatsapp-list"), CONFIG.whatsapp);
renderList(document.getElementById("locations-list"), CONFIG.locations);
renderList(document.getElementById("instagram-list"), CONFIG.instagram);

/* ---------- Background video ---------- */
const bgVideo = document.getElementById("bgVideo");
if (bgVideo) {
  bgVideo.play().catch(() => { });
}

/* ---------- Scroll reveal for About Us ---------- */
const aboutSection = document.getElementById("about");
if (aboutSection) {
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            aboutSection.classList.add("is-visible");
            observer.disconnect();
          }
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(aboutSection);
  } else {
    aboutSection.classList.add("is-visible");
  }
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
