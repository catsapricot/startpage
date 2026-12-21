const THEMES = ["gruvbox", "catppuccin-frappe"];

// Terapkan theme tersimpan sebelum halaman tampil, supaya tidak berkedip
document.documentElement.dataset.theme = localStorage.getItem("theme") || "gruvbox";

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("theme-toggle");
  const updateLabel = () => {
    btn.textContent = `[ ${document.documentElement.dataset.theme} ]`;
  };
  updateLabel();

  btn.addEventListener("click", () => {
    const current = document.documentElement.dataset.theme;
    const next = THEMES[(THEMES.indexOf(current) + 1) % THEMES.length];
    document.documentElement.dataset.theme = next;
    localStorage.setItem("theme", next);
    updateLabel();
  });
});