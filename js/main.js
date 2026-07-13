// ==========================================
// Happy Birthday Website
// Main JavaScript
// ==========================================

// Loader
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");

  setTimeout(() => {
    loader.style.opacity = "0";

    setTimeout(() => {
      loader.style.display = "none";
    }, 800);
  }, 2000);
});

// ==========================================
// Floating Balloons
// ==========================================

const balloonContainer = document.getElementById("balloons");

const colors = [
  "#ff4d6d",
  "#ff9f1c",
  "#ffd60a",
  "#70e000",
  "#00bbf9",
  "#9d4edd",
  "#ff85a1",
];

function createBalloon() {
  const balloon = document.createElement("div");

  balloon.classList.add("balloon");

  balloon.style.left = Math.random() * 100 + "%";

  balloon.style.background = colors[Math.floor(Math.random() * colors.length)];

  balloon.style.animationDuration = 6 + Math.random() * 6 + "s";

  balloon.style.opacity = Math.random() * 0.6 + 0.3;

  balloonContainer.appendChild(balloon);

  setTimeout(() => {
    balloon.remove();
  }, 12000);
}

setInterval(createBalloon, 500);

// ==========================================
// Floating Particles
// ==========================================

const particleContainer = document.getElementById("particles");

function createParticle() {
  const particle = document.createElement("span");

  particle.classList.add("particle");

  particle.style.left = Math.random() * 100 + "%";

  particle.style.width = particle.style.height = 2 + Math.random() * 5 + "px";

  particle.style.animationDuration = 5 + Math.random() * 5 + "s";

  particleContainer.appendChild(particle);

  setTimeout(() => {
    particle.remove();
  }, 10000);
}

setInterval(createParticle, 150);

// ==========================================
// Smooth Scroll
// ==========================================

document.querySelectorAll("a[href^='#']").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();

    const target = document.querySelector(link.getAttribute("href"));

    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
      });
    }
  });
});

// ==========================================
// Surprise Button
// ==========================================

const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", () => {
  document.querySelector("#gallery").scrollIntoView({
    behavior: "smooth",
  });
});

// ==========================================
// Reveal Animation
// ==========================================

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.2,
  },
);

document.querySelectorAll("section").forEach((section) => {
  section.classList.add("fade-in");

  observer.observe(section);
});

// ==========================================
// Gift Box
// ==========================================

const giftBox = document.getElementById("giftBox");

const giftMessage = document.getElementById("giftMessage");

if (giftBox) {
  giftBox.addEventListener("click", () => {
    giftBox.style.transform = "scale(1.2) rotate(10deg)";

    giftMessage.style.display = "block";

    confetti({
      particleCount: 250,

      spread: 120,

      origin: {
        y: 0.6,
      },
    });
  });
}

// ==========================================
// Cake
// ==========================================

const cakeBtn = document.getElementById("cakeBtn");

if (cakeBtn) {
  cakeBtn.addEventListener("click", () => {
    confetti({
      particleCount: 500,

      spread: 180,

      origin: {
        y: 0.7,
      },
    });

    alert("🎉 Happy Birthday Yashita ❤️");
  });
}

// ==========================================
// Typing Effect
// ==========================================

const typing = document.getElementById("typingText");

if (typing) {
  const text = typing.innerText;

  typing.innerHTML = "";

  let i = 0;

  function typeWriter() {
    if (i < text.length) {
      typing.innerHTML += text.charAt(i);

      i++;

      setTimeout(typeWriter, 25);
    }
  }

  setTimeout(typeWriter, 1200);
}
