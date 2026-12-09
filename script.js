// Shared day/night theme
(() => {
  const root = document.documentElement;
  const button = document.getElementById("theme-toggle");
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  let saved;
  try {
    saved = localStorage.getItem("theme");
  } catch {}
  function apply(theme) {
    root.dataset.theme = theme;
    if (button) {
      button.firstElementChild.textContent = theme === "dark" ? "☀" : "☾";
      button.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode",
      );
      button.title = button.getAttribute("aria-label");
    }
  }
  apply(
    saved === "light" || saved === "dark"
      ? saved
      : media.matches
        ? "dark"
        : "light",
  );
  button?.addEventListener("click", () => {
    saved = root.dataset.theme === "dark" ? "light" : "dark";
    apply(saved);
    try {
      localStorage.setItem("theme", saved);
    } catch {}
  });
  media.addEventListener("change", (e) => {
    if (!saved) apply(e.matches ? "dark" : "light");
  });
  window.addEventListener("storage", (e) => {
    if (e.key === "theme" && ["light", "dark"].includes(e.newValue)) {
      saved = e.newValue;
      apply(saved);
    }
  });
  const inTranscripts = document.body.classList.contains("transcript-page");
  const current = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((a) => {
    const active = inTranscripts
      ? a.textContent.trim() === "Transcripts"
      : a.getAttribute("href") === current;
    if (active) a.setAttribute("aria-current", "page");
  });
  const year = document.getElementById("current-year");
  if (year) year.textContent = new Date().getFullYear();
})();
