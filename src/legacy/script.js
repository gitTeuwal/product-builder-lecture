const themeToggle = document.getElementById("theme-toggle");
export {};

function setTheme(theme) {
  const isDark = theme === "dark";
  const label = isDark ? "화이트 모드로 전환" : "다크 모드로 전환";

  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  themeToggle.setAttribute("aria-label", label);
  themeToggle.setAttribute("title", label);
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.querySelector(".theme-icon").textContent = isDark ? "☀" : "☾";
}

const savedTheme =
  localStorage.getItem("chlab-theme") ||
  localStorage.getItem("lotto-theme");
if (themeToggle) {
  setTheme(savedTheme === "dark" ? "dark" : "light");
  themeToggle.addEventListener("click", () => {
    const nextTheme =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("chlab-theme", nextTheme);
  });
}
