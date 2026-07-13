// ======================================
// Birthday Website
// Confetti & Fireworks
// ======================================

// Firework Effect
function launchFireworks() {
  const duration = 5000;

  const animationEnd = Date.now() + duration;

  const interval = setInterval(() => {
    if (Date.now() > animationEnd) {
      clearInterval(interval);

      return;
    }

    confetti({
      particleCount: 6,

      angle: 60,

      spread: 70,

      origin: {
        x: 0,
      },
    });

    confetti({
      particleCount: 6,

      angle: 120,

      spread: 70,

      origin: {
        x: 1,
      },
    });
  }, 200);
}

// ======================================
// Big Confetti
// ======================================

function birthdayBlast() {
  confetti({
    particleCount: 400,

    spread: 180,

    origin: {
      y: 0.6,
    },
  });
}

// ======================================
// Hearts
// ======================================

function heartsRain() {
  confetti({
    particleCount: 120,

    spread: 360,

    scalar: 1.3,

    shapes: ["heart"],

    origin: {
      y: 0.6,
    },
  });
}

// ======================================
// Stars
// ======================================

function starsRain() {
  confetti({
    particleCount: 100,

    spread: 360,

    scalar: 1.2,

    shapes: ["star"],

    origin: {
      y: 0.6,
    },
  });
}

// ======================================
// Start Button
// ======================================

const startButton = document.getElementById("startBtn");

if (startButton) {
  startButton.addEventListener("click", () => {
    birthdayBlast();
  });
}

// ======================================
// Gift
// ======================================

const gift = document.getElementById("giftBox");

if (gift) {
  gift.addEventListener("click", () => {
    birthdayBlast();

    heartsRain();
  });
}

// ======================================
// Cake
// ======================================

const cakeButton = document.getElementById("cakeBtn");

if (cakeButton) {
  cakeButton.addEventListener("click", () => {
    birthdayBlast();

    heartsRain();

    starsRain();

    launchFireworks();
  });
}

// ======================================
// Auto Celebration
// ======================================

setTimeout(() => {
  confetti({
    particleCount: 250,

    spread: 180,

    origin: {
      y: 0.5,
    },
  });
}, 4000);

// ======================================
// Floating Celebration Every 20 Seconds
// ======================================

setInterval(() => {
  confetti({
    particleCount: 80,

    spread: 120,

    origin: {
      x: Math.random(),

      y: Math.random() * 0.5,
    },
  });
}, 20000);

// ======================================
// Final Surprise
// ======================================

const finalSection = document.querySelector(".final");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        birthdayBlast();

        launchFireworks();

        heartsRain();
      }
    });
  },
  {
    threshold: 0.7,
  },
);

if (finalSection) {
  observer.observe(finalSection);
}

// ======================================
// Double Click Anywhere
// ======================================

document.addEventListener("dblclick", () => {
  birthdayBlast();

  heartsRain();
});

// ======================================
// Keyboard Surprise
// Press H
// ======================================

document.addEventListener("keydown", (e) => {
  if (e.key.toLowerCase() === "h") {
    heartsRain();
  }
});

// ======================================
// End
// ======================================
