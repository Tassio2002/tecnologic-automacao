import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/manrope";
import "@fontsource-variable/jetbrains-mono";
import "./style.css";

const $ = (selector, ctx = document) => ctx.querySelector(selector);
const $$ = (selector, ctx = document) => Array.from(ctx.querySelectorAll(selector));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Header e menu mobile */

const header = $("#topo");
const menuToggle = $("#menuToggle");
const nav = $("#nav");

function updateHeader() {
  header.classList.toggle("is-scrolled", (window.scrollY || 0) > 12);
}

window.addEventListener("scroll", updateHeader, { passive: true });
updateHeader();

function setMenu(open) {
  nav.classList.toggle("is-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
}

menuToggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));

nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});

document.addEventListener("click", (event) => {
  if (!nav.classList.contains("is-open")) return;
  if (!nav.contains(event.target) && !menuToggle.contains(event.target)) setMenu(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("is-open")) {
    setMenu(false);
    menuToggle.focus();
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 1020) setMenu(false);
});

/* Animações de entrada */

const revealEls = $$(".reveal");

if (reduceMotion || !("IntersectionObserver" in window)) {
  revealEls.forEach((el) => el.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -5% 0px" }
  );

  revealEls.forEach((el) => revealObserver.observe(el));
}

/* FAQ — mantém uma pergunta aberta por vez */

const faqItems = $$(".faq-item");

faqItems.forEach((item) => {
  item.addEventListener("toggle", () => {
    if (!item.open) return;
    faqItems.forEach((other) => {
      if (other !== item && other.open) other.open = false;
    });
  });
});

/* WhatsApp — botões ainda sem link. Quando o número existir, troque por um <a href="https://wa.me/55..."> 
   ou preencha WHATSAPP_URL abaixo para ativar todos de uma vez. */

const WHATSAPP_URL = "";

$$(".js-whatsapp").forEach((button) => {
  button.addEventListener("click", () => {
    if (!WHATSAPP_URL) return;
    window.open(WHATSAPP_URL, "_blank", "noopener,noreferrer");
  });
});

/* Ano no rodapé */

$$("[data-year]").forEach((el) => {
  el.textContent = String(new Date().getFullYear());
});
