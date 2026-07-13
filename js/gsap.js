// ==========================================
// GSAP Animations
// Happy Birthday Yashita ❤️
// ==========================================

// Hero Animation
gsap.registerPlugin(ScrollTrigger);

const heroTimeline = gsap.timeline({
  defaults: {
    ease: "power3.out",
  },
});

heroTimeline

  .from(".navbar", {
    y: -80,
    opacity: 0,
    duration: 1,
  })

  .from(".hero h3", {
    y: 40,
    opacity: 0,
    duration: 0.8,
  })

  .from("#birthdayText", {
    scale: 0.5,
    opacity: 0,
    duration: 1,
  })

  .from(".hero h2", {
    y: 40,
    opacity: 0,
    duration: 0.8,
  })

  .from(".hero p", {
    y: 40,
    opacity: 0,
    stagger: 0.2,
    duration: 0.8,
  })

  .from("#startBtn", {
    scale: 0,
    rotation: 360,
    duration: 0.8,
  })

  .from(".scroll-down", {
    opacity: 0,
    y: 20,
    duration: 0.6,
  });

// ==========================================
// Floating Hero
// ==========================================

gsap.to(".hero-content", {
  y: -15,

  repeat: -1,

  yoyo: true,

  duration: 3,

  ease: "sine.inOut",
});

// ==========================================
// Gallery Animation
// ==========================================

gsap.utils.toArray(".photo-card").forEach((card) => {
  gsap.from(card, {
    scrollTrigger: {
      trigger: card,

      start: "top 85%",
    },

    opacity: 0,

    y: 80,

    scale: 0.9,

    duration: 1,
  });
});

// ==========================================
// Timeline
// ==========================================

gsap.utils.toArray(".timeline-item").forEach((item) => {
  gsap.from(item, {
    scrollTrigger: {
      trigger: item,

      start: "top 85%",
    },

    opacity: 0,

    x: -80,

    duration: 1,
  });
});

// ==========================================
// Letter
// ==========================================

gsap.from(".letter-box", {
  scrollTrigger: {
    trigger: ".letter",

    start: "top 80%",
  },

  y: 120,

  opacity: 0,

  duration: 1.2,
});

// ==========================================
// Love Cards
// ==========================================

gsap.from(".card", {
  scrollTrigger: {
    trigger: ".cards",

    start: "top 80%",
  },

  y: 60,

  opacity: 0,

  stagger: 0.2,

  duration: 0.8,
});

// ==========================================
// Wishes
// ==========================================

gsap.from(".wish-item", {
  scrollTrigger: {
    trigger: ".wish-grid",

    start: "top 80%",
  },

  scale: 0.5,

  opacity: 0,

  stagger: 0.1,

  duration: 0.7,
});

// ==========================================
// Gift Box
// ==========================================

gsap.from(".gift-box", {
  scrollTrigger: {
    trigger: ".gift",

    start: "top 80%",
  },

  rotation: 360,

  scale: 0,

  duration: 1.2,
});

// Floating Gift

gsap.to(".gift-box", {
  y: -15,

  repeat: -1,

  yoyo: true,

  duration: 2,
});

// ==========================================
// Cake
// ==========================================

gsap.from(".cake img", {
  scrollTrigger: {
    trigger: ".cake",

    start: "top 80%",
  },

  scale: 0,

  rotation: 360,

  duration: 1.2,
});

// ==========================================
// Quote Boxes
// ==========================================

gsap.from(".quote-box", {
  scrollTrigger: {
    trigger: ".quotes",

    start: "top 80%",
  },

  opacity: 0,

  x: -80,

  stagger: 0.2,

  duration: 0.8,
});

// ==========================================
// Thank You Section
// ==========================================

gsap.from(".thankyou p", {
  scrollTrigger: {
    trigger: ".thankyou",

    start: "top 80%",
  },

  opacity: 0,

  y: 30,

  stagger: 0.15,

  duration: 0.6,
});

// ==========================================
// Final Section
// ==========================================

gsap.from(".final", {
  scrollTrigger: {
    trigger: ".final",

    start: "top 75%",
  },

  opacity: 0,

  scale: 0.9,

  duration: 1.2,
});

// ==========================================
// Footer
// ==========================================

gsap.from("footer", {
  scrollTrigger: {
    trigger: "footer",

    start: "top 95%",
  },

  opacity: 0,

  y: 50,

  duration: 1,
});

// ==========================================
// Continuous Heart Animation
// ==========================================

gsap.to(".heart", {
  scale: 1.2,

  repeat: -1,

  yoyo: true,

  duration: 0.8,
});
