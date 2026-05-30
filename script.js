(() => {
  // Sticky nav background on scroll
  const nav = document.getElementById("nav");
  const onScroll = () => {
    nav.classList.toggle("is-scrolled", window.scrollY > 40);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Reservation form — fake confirmation
  const form = document.getElementById("reserve-form");
  const confirm = document.getElementById("reserve-confirm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    form
      .querySelectorAll("input, select, textarea, button")
      .forEach((el) => (el.disabled = true));
    confirm.hidden = false;
    confirm.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  // Date input — min = today
  const dateInput = form.querySelector('input[name="date"]');
  if (dateInput) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.min = today;
    dateInput.value = today;
  }

  // Reveal-on-scroll
  const els = document.querySelectorAll(
    ".story__inner, .section__head, .menu__group, .visit__info, .visit__map, .reserve__inner",
  );
  els.forEach((el) => el.classList.add("reveal"));
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
  );
  els.forEach((el) => io.observe(el));
})();
