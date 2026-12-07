const root = document.documentElement;
const themeStorageKey = "portfolio-theme-v2";
const progress = document.querySelector(".navigation-progress");
const searchOverlay = document.querySelector(".search-overlay");
const searchInput = document.querySelector(".search-modal input");
const searchResults = document.querySelector(".search-results");
const mobilePanel = document.querySelector(".mobile-panel");
const menuToggle = document.querySelector(".menu-toggle");
const closeMenuButton = document.querySelector(".close-menu");
let focusBeforeOverlay = null;

let searchIndex = window.SEARCH_INDEX || [];
let normalizedSearchIndex = [];
let searchIndexState = window.SEARCH_INDEX ? "ready" : "idle";
let searchLoadPromise;

const searchMessages = {
  en: {
    loading: "Loading search...",
    unavailable: "Search is temporarily unavailable.",
    noResults: "No results",
    tryAgain: "Try a different keyword.",
  },
  "zh-Hant": {
    loading: "正在載入搜尋資料……",
    unavailable: "搜尋功能暫時無法使用。",
    noResults: "找不到結果",
    tryAgain: "請嘗試其他關鍵字。",
  },
  "zh-Hans": {
    loading: "正在加载搜索资料……",
    unavailable: "搜索功能暂时无法使用。",
    noResults: "找不到结果",
    tryAgain: "请尝试其他关键词。",
  },
};
const searchUi = searchMessages[document.documentElement.lang] || searchMessages.en;

const searchIndexUrl = new URL(
  document.body.dataset.searchIndex || "./search-index.json",
  window.location.href,
);
const searchBase = new URL(".", searchIndexUrl);

function shouldOpenInNewTab(href) {
  if (!href) return false;
  if (href.startsWith("#")) return false;
  if (href.startsWith("mailto:")) return false;
  if (href.startsWith("tel:")) return false;
  if (href.startsWith("javascript:")) return false;
  try {
    const url = new URL(href, window.location.href);
    return url.origin !== window.location.origin;
  } catch {
    return false;
  }
}

function applyLinkTargets(scope = document) {
  scope.querySelectorAll("a[href]").forEach((link) => {
    const href = link.getAttribute("href") || "";
    if (!shouldOpenInNewTab(href)) return;
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
  });
}

function prepareSearchIndex(items) {
  searchIndex = items;
  searchIndexState = "ready";
  normalizedSearchIndex = items.map((item) => ({
      item,
      titleText: normalizeSearchText(item.title),
      descriptionText: normalizeSearchText(item.description),
      haystack: normalizeSearchText(`${item.title} ${item.description} ${item.category || ""} ${item.content || ""}`),
  }));
}

if (window.SEARCH_INDEX) prepareSearchIndex(window.SEARCH_INDEX);

async function loadSearchIndex() {
  if (searchIndexState === "ready") return;
  if (searchLoadPromise) return searchLoadPromise;
  searchIndexState = "loading";
  const fallback = () => new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = new URL("search-index-inline.js", searchIndexUrl).href;
    script.onload = () => Array.isArray(window.SEARCH_INDEX) ? resolve(window.SEARCH_INDEX) : reject(new Error("Invalid search index"));
    script.onerror = () => { script.remove(); reject(new Error("Search index unavailable")); };
    document.head.append(script);
  });
  searchLoadPromise = (async () => {
    try {
      let items;
      if (location.protocol === "file:") items = await fallback();
      else {
        try {
          const response = await fetch(searchIndexUrl);
          if (!response.ok) throw new Error("Search index unavailable");
          items = await response.json();
          if (!Array.isArray(items)) throw new Error("Invalid search index");
        } catch { items = await fallback(); }
      }
      prepareSearchIndex(items);
    } catch {
      searchIndexState = "error";
      searchLoadPromise = null; // A later open can retry.
    }
    if (searchInput?.value?.trim()) renderSearch(searchInput.value);
  })();
  return searchLoadPromise;
}

function escapeSearch(value) {
  return String(value || "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function normalizeSearchText(value) {
  return String(value || "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function setTheme(theme) {
  root.dataset.theme = theme;
  try { localStorage.setItem(themeStorageKey, theme); } catch { /* Keep controls usable when storage is blocked. */ }
}

function toggleTheme() {
  setTheme(root.dataset.theme === "dark" ? "light" : "dark");
}

function renderSearch(query) {
  if (!searchResults) return;
  const value = normalizeSearchText(query);
  if (!value) {
    searchResults.innerHTML = "";
    searchResults.classList.remove("active");
    return;
  }
  if (searchIndexState !== "ready") {
    const message = searchIndexState === "loading" ? searchUi.loading : searchUi.unavailable;
    searchResults.innerHTML = `<div class="search-empty"><strong>${message}</strong></div>`;
    searchResults.classList.add("active");
    return;
  }
  const tokens = value.split(" ").filter(Boolean);
  const source = normalizedSearchIndex.length
    ? normalizedSearchIndex
    : searchIndex.map((item) => ({
        item,
        titleText: normalizeSearchText(item.title),
        descriptionText: normalizeSearchText(item.description),
        haystack: normalizeSearchText(`${item.title} ${item.description} ${item.category || ""} ${item.content || ""}`),
      }));
  const matches = source
    .filter(({ haystack }) => tokens.every((token) => haystack.includes(token)))
    .map(({ item, titleText, descriptionText }) => ({
      item,
      rank: titleText === value
        ? 4
        : titleText.startsWith(value)
          ? 3
          : titleText.includes(value)
            ? 2
            : descriptionText.includes(value)
              ? 1
              : 0,
    }))
    .sort((a, b) => b.rank - a.rank)
    .map(({ item }) => item);

  searchResults.innerHTML = (matches.length ? matches : [{
    title: searchUi.noResults,
    description: searchUi.tryAgain,
    href: "",
    empty: true,
  }])
    .slice(0, 8)
    .map((item) => {
      if (item.empty) {
        return `<div class="search-empty"><strong>${escapeSearch(item.title)}</strong><br><small>${escapeSearch(item.description)}</small></div>`;
      }
      const url = new URL(item.href, searchBase);
      if (!["http:", "https:", "file:"].includes(url.protocol)) return "";
      return `<a href="${escapeSearch(url.href)}"><strong>${escapeSearch(item.title)}</strong><br><small>${escapeSearch(item.description)}</small></a>`;
    })
    .join("");
  applyLinkTargets(searchResults);
  searchResults.classList.add("active");
}

function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  if (!progress) return;
  progress.style.width = `${percent}%`;
}

let storedTheme;
try { storedTheme = localStorage.getItem(themeStorageKey); } catch { /* Use the system theme without persistence. */ }
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
setTheme(storedTheme || systemTheme);

document.querySelectorAll(".theme-toggle").forEach((button) => {
  button.addEventListener("click", toggleTheme);
});

document.querySelectorAll(".search-button").forEach((button) => {
  button.addEventListener("click", () => {
    if (!searchOverlay || !searchInput) return;
    focusBeforeOverlay = button;
    searchOverlay.classList.add("active");
    searchInput.focus();
    void loadSearchIndex();
  });
});

function closeSearch() {
  if (!searchOverlay) return;
  searchOverlay.classList.remove("active");
  if (searchInput) searchInput.value = "";
  renderSearch("");
  focusBeforeOverlay?.focus();
  focusBeforeOverlay = null;
}

function closeMobileMenu({ restoreFocus = true } = {}) {
  if (!mobilePanel || !menuToggle) return;
  mobilePanel.classList.remove("open");
  mobilePanel.setAttribute("aria-hidden", "true");
  mobilePanel.inert = true;
  menuToggle.setAttribute("aria-expanded", "false");
  if (restoreFocus) menuToggle.focus();
}

searchOverlay?.addEventListener("click", (event) => {
  if (event.target === searchOverlay) {
    closeSearch();
  }
});

searchInput?.addEventListener("input", (event) => renderSearch(event.target.value));

searchResults?.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (link) {
    searchOverlay.classList.remove("active");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (searchOverlay?.classList.contains("active")) closeSearch();
    if (mobilePanel?.classList.contains("open")) closeMobileMenu();
  }
  if (event.key === "Tab" && searchOverlay?.classList.contains("active")) {
    const focusable = [...searchOverlay.querySelectorAll('input, button:not([disabled]), a[href]')].filter(el => el.getClientRects().length);
    const first = focusable[0], last = focusable.at(-1);
    if (event.shiftKey && (document.activeElement === first || !searchOverlay.contains(document.activeElement))) {
      event.preventDefault(); last?.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !searchOverlay.contains(document.activeElement))) {
      event.preventDefault(); first?.focus();
    }
    return;
  }
  if (event.key === "Tab" && mobilePanel?.classList.contains("open")) {
    const focusable = [...mobilePanel.querySelectorAll('a[href], button:not([disabled])')];
    const first = focusable[0];
    const last = focusable.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
});

menuToggle?.addEventListener("click", () => {
  const isOpen = mobilePanel.classList.toggle("open");
  mobilePanel.setAttribute("aria-hidden", String(!isOpen));
  mobilePanel.inert = !isOpen;
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  if (isOpen) closeMenuButton.focus();
});

closeMenuButton?.addEventListener("click", () => closeMobileMenu());

document.querySelectorAll(".mobile-panel a").forEach((link) => {
  link.addEventListener("click", () => {
    closeMobileMenu({ restoreFocus: false });
  });
});

document.querySelectorAll('[data-share="copy"]').forEach((copyButton) => {
  copyButton.addEventListener("click", async (event) => {
    const button = event.currentTarget;
    const copyLabel = button.dataset.copyLabel || "Copy link";
    const copiedLabel = button.dataset.copiedLabel || "Copied";
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(window.location.href);
    } else {
      const temporaryInput = document.createElement("input");
      temporaryInput.value = window.location.href;
      document.body.appendChild(temporaryInput);
      temporaryInput.select();
      document.execCommand("copy");
      temporaryInput.remove();
    }
    button.textContent = copiedLabel;
    setTimeout(() => {
      button.textContent = copyLabel;
    }, 1200);
  });
});

document.querySelectorAll(".citation-copy").forEach((copyButton) => {
  copyButton.addEventListener("click", async () => {
    const value = copyButton.dataset.citation || "";
    if (!value) return;
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(value);
    } else {
      const temporaryInput = document.createElement("input");
      temporaryInput.value = value;
      document.body.appendChild(temporaryInput);
      temporaryInput.select();
      document.execCommand("copy");
      temporaryInput.remove();
    }
    const copyLabel = copyButton.dataset.copyLabel || "Copy citation";
    const copiedLabel = copyButton.dataset.copiedLabel || "Citation copied";
    copyButton.textContent = "✓";
    copyButton.setAttribute("aria-label", copiedLabel);
    setTimeout(() => {
      copyButton.textContent = "⎘";
      copyButton.setAttribute("aria-label", copyLabel);
    }, 1200);
  });
});

applyLinkTargets();

document.querySelectorAll("[data-current-year]").forEach((year) => {
  year.textContent = String(new Date().getFullYear());
});

const revealItems = [...document.querySelectorAll("[data-reveal]")];
if (revealItems.length && typeof IntersectionObserver === "function" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  root.classList.add("reveal-ready");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -8%", threshold: 0.08 });
  revealItems.forEach((item) => revealObserver.observe(item));
}

let progressFrame = 0;
window.addEventListener("scroll", () => {
  if (!progressFrame) progressFrame = requestAnimationFrame(() => { progressFrame = 0; updateProgress(); });
}, { passive: true });
updateProgress();
