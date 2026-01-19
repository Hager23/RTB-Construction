(function () {
  // Mobile menu toggle
  const burger = document.querySelector(".burger");
  const mobile = document.querySelector(".mobile");

  function setBurger(expanded) {
    if (!burger || !mobile) return;
    burger.setAttribute("aria-expanded", expanded ? "true" : "false");
    if (expanded) {
      mobile.hidden = false;
    } else {
      mobile.hidden = true;
    }
  }

  if (burger && mobile) {
    setBurger(false);

    burger.addEventListener("click", () => {
      const isOpen = burger.getAttribute("aria-expanded") === "true";
      setBurger(!isOpen);
    });

    // Close on link tap
    mobile.addEventListener("click", (e) => {
      const a = e.target.closest("a");
      if (a) setBurger(false);
    });

    // Close on resize to desktop
    window.addEventListener("resize", () => {
      if (window.innerWidth > 980) setBurger(false);
    });
  }

  // Quote modal (Home page)
  const modal = document.getElementById("quoteModal");
  const opens = document.querySelectorAll(".js-quote-open");

  function openModal() {
    if (!modal) return;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
  }
  function closeModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  opens.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      // Only open modal if we are on a page that has it
      if (!modal) return;
      e.preventDefault();
      openModal();
    });
  });

  if (modal) {
    modal.addEventListener("click", (e) => {
      const t = e.target;
      if (t && t.dataset && t.dataset.close) closeModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }
})();
