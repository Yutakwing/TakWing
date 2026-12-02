(() => {
  let stored;
  try { stored = localStorage.getItem("portfolio-theme-v2"); } catch {}
  document.documentElement.dataset.theme = stored || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
})();
