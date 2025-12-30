// ===============================
// MAIN INTERACTIONS (MOBILE-FIRST)
// ===============================

document.addEventListener("DOMContentLoaded", () => {

  /* ===============================
     BUTTON TAP FEEDBACK (MOBILE)
  =============================== */
  const buttons = document.querySelectorAll(".btn");

  buttons.forEach(btn => {
    btn.addEventListener("touchstart", () => {
      btn.classList.add("shadow-pulse");
    });

    btn.addEventListener("touchend", () => {
      setTimeout(() => {
        btn.classList.remove("shadow-pulse");
      }, 200);
    });
  });

  /* ===============================
     VIDEO TOUCH PLAY (PORTFOLIO)
  =============================== */
  const videoCards = document.querySelectorAll(".video-card video");

  videoCards.forEach(video => {
    video.addEventListener("click", () => {
      if (video.paused) {
        video.play();
      } else {
        video.pause();
      }
    });
  });

  /* ===============================
     ADMIN DOUBLE TAP (MOBILE)
  =============================== */
  const admin = document.querySelector(".admin");
  let tapCount = 0;
  let tapTimer = null;

  if (admin) {
    admin.addEventListener("touchstart", () => {
      tapCount++;

      clearTimeout(tapTimer);

      tapTimer = setTimeout(() => {
        tapCount = 0;
      }, 400);

      if (tapCount === 2) {
        const links = admin.querySelector(".admin-links");
        if (links) {
          links.style.display =
            links.style.display === "block" ? "none" : "block";
        }
        tapCount = 0;
      }
    });
  }

  /* ===============================
     SAFE MODE (LOW-END DEVICES)
  =============================== */
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion) {
    document.body.classList.add("reduced-motion");
  }

});

