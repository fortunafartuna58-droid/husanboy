// ===============================
// INTRO LOADER CONTROL
// ===============================

document.addEventListener("DOMContentLoaded", () => {
  const intro = document.getElementById("intro");

  // Agar intro mavjud bo'lmasa — xato bermasin
  if (!intro) return;

  // Minimal loader vaqti (ms)
  const INTRO_DURATION = 2600;

  // Telefonlarda yumshoq ishlashi uchun
  setTimeout(() => {
    document.body.classList.add("loaded");

    // DOM dan butunlay olib tashlash
    setTimeout(() => {
      intro.remove();
    }, 1000);

  }, INTRO_DURATION);
});
