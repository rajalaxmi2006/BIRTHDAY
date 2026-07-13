const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let isPlaying = false;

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

function pauseMusic() {
  music.pause();
  isPlaying = false;
  musicBtn.innerHTML = "🎵";
  musicBtn.classList.remove("playing");
}

musicBtn.addEventListener("click", () => {
  if (isPlaying) {
    pauseMusic();
  } else {
    playMusic();
  }
});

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

music.volume = 0.45;

document.addEventListener("keydown", (e) => {
  if (e.key.toLowerCase() === "m") {
    if (isPlaying) {
      pauseMusic();
    } else {
      playMusic();
    }
  }
});

music.addEventListener("ended", () => {
  music.currentTime = 0;
  playMusic();
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    music.volume = 0.15;
  } else {
    music.volume = 0.45;
  }
});

musicBtn.addEventListener("mouseenter", () => {
  musicBtn.style.transform = "scale(1.15)";
});

musicBtn.addEventListener("mouseleave", () => {
  musicBtn.style.transform = "";
});
