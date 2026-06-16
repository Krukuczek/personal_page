// ===================== Reveal on scroll =====================
document.addEventListener("DOMContentLoaded", () => {
  const reveals = document.querySelectorAll(".reveal-left, .reveal-right");

  // Hero elements animate immediately on load
  const heroLeft = document.querySelector(".hero .reveal-left");
  const heroRight = document.querySelector(".hero .reveal-right");
  requestAnimationFrame(() => {
    setTimeout(() => heroLeft?.classList.add("is-visible"), 100);
    setTimeout(() => heroRight?.classList.add("is-visible"), 250);
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -60px 0px" });

  reveals.forEach(el => {
    if (el.closest(".hero")) return; // already handled above
    observer.observe(el);
  });

  // ===================== Active nav link on scroll =====================
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav__links .pill");

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach(link => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(section => navObserver.observe(section));
});
