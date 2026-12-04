(function() {
  "use strict";

  const storageKey = "bizland-color-mode";
  const root = document.documentElement;
  const savedTheme = localStorage.getItem(storageKey);

  function applyTheme(theme) {
    const isDark = theme === "dark";
    root.dataset.theme = isDark ? "dark" : "light";
    root.style.colorScheme = isDark ? "dark" : "light";

    document.querySelectorAll(".theme-toggle").forEach((button) => {
      const label = isDark ? "Hellmodus aktivieren" : "Dunkelmodus aktivieren";
      button.setAttribute("aria-label", label);
      button.setAttribute("title", label);

      const icon = button.querySelector("i");
      icon.classList.toggle("bi-moon-stars-fill", !isDark);
      icon.classList.toggle("bi-sun-fill", isDark);
    });
  }

  applyTheme(savedTheme === "dark" ? "dark" : "light");

  document.querySelectorAll(".theme-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const theme = root.dataset.theme === "dark" ? "light" : "dark";
      localStorage.setItem(storageKey, theme);
      applyTheme(theme);
    });
  });
})();
