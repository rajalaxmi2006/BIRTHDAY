// =============================================
// Birthday Website
// Music Controller
// =============================================

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let isPlaying = false;

// =============================================
// Play Music
// =============================================

function playMusic() {
  music
    .play()
    .then(() => {
      isPlaying = true;

      musicBtn.innerHTML = "⏸️";

      musicBtn.classList.add("playing");
    })
    .catch(() => {
      console.log("Autoplay blocked.");
    });
}

// =============================================
// Pause Music
// =============================================

function pauseMusic() {
  music.pause();

  isPlaying = false;

  musicBtn.innerHTML = "🎵";

  musicBtn.classList.remove("playing");
}

// =============================================
// Toggle
// =============================================

musicBtn.addEventListener("click", () => {
  if (isPlaying) {
    pauseMusic();
  } else {
    playMusic();
  }
});

// =============================================
// Auto Start
// (Browsers require user interaction)
// =============================================

document.addEventListener(
  "click",
  () => {
    if (!isPlaying) {
      playMusic();
    }
  },
  {
    once: true,
  },
);

// =============================================
// Volume
// =============================================

music.volume = 0.45;

// =============================================
// Keyboard Shortcut (M)
// =============================================

document.addEventListener("keydown", (e) => {
  if (e.key.toLowerCase() === "m") {
    if (isPlaying) {
      pauseMusic();
    } else {
      playMusic();
    }
  }
});

// =============================================
// End Event
// =============================================

music.addEventListener("ended", () => {
  music.currentTime = 0;

  playMusic();
});

// =============================================
// Page Visibility
// =============================================

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    music.volume = 0.15;
  } else {
    music.volume = 0.45;
  }
});

// =============================================
// Button Hover Effect
// =============================================

musicBtn.addEventListener("mouseenter", () => {
  musicBtn.style.transform = "scale(1.15)";
});

musicBtn.addEventListener("mouseleave", () => {
  musicBtn.style.transform = "";
});
