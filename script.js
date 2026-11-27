const themeButton = document.querySelector("#theme-button");

if (localStorage.getItem("theme") === "dark") document.body.classList.add("dark");

function updateThemeButton() {
  if (!themeButton) return;
  const darkMode = document.body.classList.contains("dark");
  themeButton.innerHTML = darkMode ? "<span aria-hidden=\"true\">☀</span>" : "<span aria-hidden=\"true\">☾</span>";
  themeButton.setAttribute("aria-label", darkMode ? "Switch to light mode" : "Switch to dark mode");
}

updateThemeButton();

themeButton?.addEventListener("click", () => {
  const darkMode = document.body.classList.toggle("dark");
  localStorage.setItem("theme", darkMode ? "dark" : "light");
  updateThemeButton();
});

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealItems = document.querySelectorAll(".services-preview, .page-shell > *, .service-list article, .gallery img, .service-panel");

if (!reduceMotion && "IntersectionObserver" in window) {
  revealItems.forEach((item, index) => {
    item.classList.add("reveal");
    item.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 80}ms`);
  });
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.15 });
  revealItems.forEach((item) => observer.observe(item));
}

const galleryImages = document.querySelectorAll(".gallery img");
if (galleryImages.length) {
  const lightbox = document.createElement("div");
  lightbox.className = "lightbox";
  lightbox.innerHTML = '<button class="lightbox-close" type="button" aria-label="Close image">×</button><img alt=""><p></p>';
  document.body.append(lightbox);
  const lightboxImage = lightbox.querySelector("img");
  const lightboxCaption = lightbox.querySelector("p");
  const closeLightbox = () => lightbox.classList.remove("open");
  galleryImages.forEach((image) => {
    image.tabIndex = 0;
    image.setAttribute("role", "button");
    image.setAttribute("aria-label", `View larger: ${image.alt}`);
    const showImage = () => { lightboxImage.src = image.src; lightboxImage.alt = image.alt; lightboxCaption.textContent = image.alt; lightbox.classList.add("open"); };
    image.addEventListener("click", showImage);
    image.addEventListener("keydown", (event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); showImage(); } });
  });
  lightbox.addEventListener("click", (event) => { if (event.target === lightbox) closeLightbox(); });
  lightbox.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") closeLightbox(); });
}
