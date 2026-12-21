const SAUNG_LOBSTER_CONFIG = {
  whatsapp: {
    number: "6282125007726"
  },
  shopee: {
    storeUrl: "",
    products: {
      bibit: "",
      indukan: "",
      konsumsi: ""
    }
  }
};

const header = document.querySelector(".site-header");
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");

function setMenu(open) {
  navMenu.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Tutup navigasi" : "Buka navigasi");
  document.body.classList.toggle("menu-open", open);
}

navToggle.addEventListener("click", () => setMenu(navToggle.getAttribute("aria-expanded") !== "true"));
navMenu.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navMenu.classList.contains("open")) {
    setMenu(false);
    navToggle.focus();
  }
});

window.matchMedia("(min-width: 901px)").addEventListener("change", (event) => {
  if (event.matches) setMenu(false);
});

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 12);
}, { passive: true });

document.querySelectorAll(".whatsapp-link").forEach((link) => {
  const message = link.dataset.message || "Halo Saung Lobster, saya ingin bertanya mengenai produk dan layanan.";
  link.href = `https://wa.me/${SAUNG_LOBSTER_CONFIG.whatsapp.number}?text=${encodeURIComponent(message)}`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

const lightbox = document.querySelector("#lightbox");
const lightboxImage = lightbox.querySelector("img");
const galleryItems = [...document.querySelectorAll(".gallery-item")];
let activeIndex = 0;

function showGalleryItem(index) {
  activeIndex = (index + galleryItems.length) % galleryItems.length;
  const item = galleryItems[activeIndex];
  lightboxImage.src = item.dataset.full;
  lightboxImage.alt = item.getAttribute("aria-label").replace("Buka ", "");
}

galleryItems.forEach((item, index) => {
  item.addEventListener("click", () => {
    showGalleryItem(index);
    lightbox.showModal();
  });
});

lightbox.querySelector(".prev").addEventListener("click", () => showGalleryItem(activeIndex - 1));
lightbox.querySelector(".next").addEventListener("click", () => showGalleryItem(activeIndex + 1));
lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") showGalleryItem(activeIndex - 1);
  if (event.key === "ArrowRight") showGalleryItem(activeIndex + 1);
});

document.querySelector("#year").textContent = new Date().getFullYear();
