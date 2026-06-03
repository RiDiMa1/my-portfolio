// ==========================
// Smooth Scroll Reveal
// ==========================

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.15,
  }
);

const hiddenElements = document.querySelectorAll(
  ".glass-card, .project-card, .skill-card, .cert-card"
);

hiddenElements.forEach((el) => {
  el.classList.add("hidden");
  observer.observe(el);
});

// ==========================
// Active Navbar Link
// ==========================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 150;

    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

// ==========================
// Navbar Background on Scroll
// ==========================

const navbar = document.querySelector("nav");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.style.background = "rgba(15,23,42,0.8)";
    navbar.style.backdropFilter = "blur(25px)";
  } else {
    navbar.style.background = "rgba(255,255,255,0.08)";
  }
});

// ==========================
// Typing Effect
// ==========================

const roleText = document.querySelector(".hero-text h2");

const roles = [
  "Aspiring Software Engineer",
  "MERN Stack Developer",
  "AWS Cloud Learner",
  "Problem Solver"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentRole = roles[roleIndex];

  if (!isDeleting) {
    roleText.textContent = currentRole.substring(0, charIndex++);
  } else {
    roleText.textContent = currentRole.substring(0, charIndex--);
  }

  let speed = isDeleting ? 50 : 100;

  if (!isDeleting && charIndex === currentRole.length + 1) {
    speed = 1500;
    isDeleting = true;
  }

  if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    speed = 300;
  }

  setTimeout(typeEffect, speed);
}

typeEffect();

// ==========================
// Hero Image Glow Effect
// ==========================

const profileImage = document.querySelector(".hero-image img");

if (profileImage) {
  profileImage.addEventListener("mousemove", () => {
    profileImage.style.transform = "scale(1.05)";
  });

  profileImage.addEventListener("mouseleave", () => {
    profileImage.style.transform = "scale(1)";
  });
}

// ==========================
// Console Message
// ==========================

console.log(
  "Portfolio Loaded Successfully 🚀 | Ridima Budhlakoti"
);