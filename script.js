// ---------- AOS Init ----------
AOS && AOS.init({ duration: 900, once: true, easing: 'ease-out-cubic' });

// ---------- Typewriter ----------
const roles = ["Web Developer", "Web & Graphic Designer", "App Developer", "Freelancer", "Problem Solver"];
let rIndex = 0, chIndex = 0;
const twSpeed = 90;
const twEl = document.querySelector(".typewriter");

function typeEffect() {
  if (!twEl) return;
  if (chIndex < roles[rIndex].length) {
    twEl.textContent += roles[rIndex].charAt(chIndex);
    chIndex++;
    setTimeout(typeEffect, twSpeed);
  } else {
    setTimeout(eraseEffect, 1400);
  }
}
function eraseEffect() {
  if (chIndex > 0) {
    twEl.textContent = roles[rIndex].substring(0, chIndex - 1);
    chIndex--;
    setTimeout(eraseEffect, 40);
  } else {
    rIndex = (rIndex + 1) % roles.length;
    setTimeout(typeEffect, 220);
  }
}
document.addEventListener("DOMContentLoaded", () => { setTimeout(typeEffect, 300); });

// ---------- Scroll to top ----------
const scrollBtn = document.getElementById("scroll-top");
window.addEventListener("scroll", () => {
  if (window.scrollY > 350) scrollBtn.classList.add("show");
  else scrollBtn.classList.remove("show");
});
scrollBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// ---------- Hamburger menu ----------
const ham = document.getElementById("hamburger");
const navList = document.getElementById("nav-list");
ham.addEventListener("click", () => {
  navList.classList.toggle("show");
});

// Close mobile menu if clicked outside
document.addEventListener("click", (e) => {
  if (window.innerWidth <= 900 && navList.classList.contains("show")) {
    const target = e.target;
    if (!target.closest("nav") && !target.closest("#hamburger")) {
      navList.classList.remove("show");
    }
  }
});

// Smooth anchor behavior for internal links (keeps offset for fixed header)
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (href.length > 1 && document.querySelector(href)) {
      e.preventDefault();
      const topOffset = 64; // header height
      const target = document.querySelector(href);
      const y = target.getBoundingClientRect().top + window.pageYOffset - topOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
      // close mobile menu
      if (navList.classList.contains("show")) navList.classList.remove("show");
    }
  });
});
