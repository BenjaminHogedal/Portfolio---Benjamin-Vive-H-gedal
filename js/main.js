// Small enhancement: smooth scroll for internal links
document.addEventListener("click", function (e) {
  const a = e.target.closest("a");
  if (!a) return;
  const href = a.getAttribute("href");
  if (href && href.startsWith("#")) {
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }
});

const revealItems = document.querySelectorAll(".reveal");

if (revealItems.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        // Meget høje afsnit (fx på iPhone) kan aldrig nå at vise 12 % på én gang.
        // Dem viser vi, så snart et stykke af dem er inde på skærmen.
        const tall = entry.boundingClientRect.height * 0.12 > window.innerHeight * 0.5;
        const enough = entry.intersectionRatio >= 0.12 || (tall && entry.intersectionRect.height > 120);
        if (entry.isIntersecting && enough) {
          entry.target.classList.add("is-visible");
        }
      });
    },
    {
      threshold: [0, 0.01, 0.02, 0.03, 0.04, 0.06, 0.08, 0.12],
      rootMargin: "0px 0px -10% 0px",
    },
  );

  revealItems.forEach((item) => observer.observe(item));
}
