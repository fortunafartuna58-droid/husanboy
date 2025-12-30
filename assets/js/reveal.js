// ===============================
// SCROLL REVEAL (MOBILE-FIRST)
// ===============================

document.addEventListener("DOMContentLoaded", () => {
  const reveals = document.querySelectorAll(".reveal");

  // Agar reveal elementlar bo'lmasa — chiqib ketadi
  if (!reveals.length) return;

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          observer.unobserve(entry.target); // faqat 1 marta chiqadi
        }
      });
    },
    {
      threshold: 0.12,          // telefon uchun mos
      rootMargin: "0px 0px -60px 0px"
    }
  );

  reveals.forEach(el => revealObserver.observe(el));
});
