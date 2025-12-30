// LOADER + SOUND
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  const sound = document.getElementById("glitchSound");

  setTimeout(() => {
    loader.style.display = "none";
    sound.volume = 0.3;
    sound.play();
  }, 2200);
});

// MOUSE DISTORTION
document.addEventListener("mousemove", (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 10;
  const y = (e.clientY / window.innerHeight - 0.5) * 10;

  document.body.style.transform =
    `translate(${x}px, ${y}px)`;
});
