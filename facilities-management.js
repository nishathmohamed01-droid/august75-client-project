(() => {
  const page = document.querySelector(".fm-page");
  if (!page) return;

  const menuToggle = page.querySelector(".fm-menu-toggle");
  const navigation = page.querySelector(".fm-navigation");

  if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      navigation.classList.toggle("fm-open", !isOpen);
    });

    navigation.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
        navigation.classList.remove("fm-open");
      }
    });
  }

  const year = page.querySelector("[data-fm-year]");
  if (year) year.textContent = String(new Date().getFullYear());
})();
