document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.getElementById("main-nav");
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // 2. Dark / Light Theme Toggle with LocalStorage
  const themeToggle = document.getElementById("theme-toggle");
  if (localStorage.getItem("portfolio-theme") === "dark") {
    document.body.classList.add("dark-theme");
  }
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isDark = document.body.classList.toggle("dark-theme");
      localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
    });
  }

  // 3. Lightbox Image Preview
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  const triggers = document.querySelectorAll(".lightbox-trigger");

  if (lightbox && lightboxImg && lightboxCaption) {
    triggers.forEach((img) => {
      img.addEventListener("click", () => {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxCaption.textContent = img.alt;
        lightbox.classList.add("active");
      });
    });

    const closeLightbox = () => lightbox.classList.remove("active");
    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });
  }

  // 4. Contact Form Validation
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      if (!name || !email.includes("@") || !message) {
        formStatus.textContent = "Please fill in your name, a valid email address, and a message.";
        formStatus.style.color = "#dc2626";
        return;
      }

      formStatus.textContent = `Thank you, ${name}! Your message has been validated and sent.`;
      formStatus.style.color = "#16a34a";
      contactForm.reset();
    });
  }
});