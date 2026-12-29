const toolCards = [...document.querySelectorAll("[data-tool-card]")];
export {};
const searchInput = document.getElementById("tool-search-input");
const categoryButtons = [...document.querySelectorAll("button[data-category]")];
const resultCount = document.getElementById("result-count");
const emptyState = document.getElementById("empty-state");
const recentList = document.getElementById("recent-list");
const favoritesToggle = document.getElementById("favorites-toggle");
const favoritesNavList = document.getElementById("favorites-nav-list");
const themeToggle = document.getElementById("theme-toggle");
const menuToggle = document.getElementById("menu-toggle");
const primaryNav = document.getElementById("primary-nav");

const STORAGE_KEYS = {
  favorites: "chlab-favorites",
  recent: "chlab-recent",
  theme: "chlab-theme",
};

function readStringArray(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(value)
      ? value.filter((item) => typeof item === "string")
      : [];
  } catch (error) {
    if (error instanceof SyntaxError) {
      localStorage.removeItem(key);
      return [];
    }
    throw error;
  }
}

function writeStringArray(key, values) {
  localStorage.setItem(key, JSON.stringify(values));
}

function setTheme(theme) {
  if (!themeToggle) return;
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  themeToggle.setAttribute(
    "aria-label",
    isDark ? "화이트 모드로 전환" : "다크 모드로 전환",
  );
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.querySelector("span").textContent = isDark ? "☀" : "☾";
}

const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
setTheme(savedTheme === "dark" ? "dark" : "light");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem(STORAGE_KEYS.theme, nextTheme);
  });
}

if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "메뉴 열기" : "메뉴 닫기");
    primaryNav.classList.toggle("is-open", !isOpen);
  });
}

if (primaryNav && menuToggle) {
  primaryNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "메뉴 열기");
      primaryNav.classList.remove("is-open");
    }
  });
}

function getCard(url) {
  return toolCards.find((card) => card.dataset.url === url);
}

function renderLinkList(container, urls, emptyMessage) {
  if (!container) return;
  container.replaceChildren();
  if (urls.length === 0) {
    const empty = document.createElement("p");
    empty.className = "list-empty";
    empty.textContent = emptyMessage;
    container.append(empty);
    return;
  }

  urls.forEach((url) => {
    const card = getCard(url);
    if (!card) return;
    const link = document.createElement("a");
    link.href = url;
    link.textContent = card.dataset.title;
    link.dataset.toolLink = "";
    container.append(link);
  });
}

let favorites = readStringArray(STORAGE_KEYS.favorites);
let recent = readStringArray(STORAGE_KEYS.recent);

function syncFavoriteButtons() {
  document.querySelectorAll("[data-favorite]").forEach((button) => {
    const card = button.closest("[data-tool-card]");
    const isFavorite = favorites.includes(card.dataset.url);
    button.setAttribute("aria-pressed", String(isFavorite));
    button.textContent = isFavorite ? "★" : "☆";
  });
}

function renderDashboard() {
  if (favoritesNavList) {
    renderLinkList(
      favoritesNavList,
      favorites,
      "아직 즐겨찾기한 콘텐츠가 없습니다.",
    );
  }
  renderLinkList(recentList, recent, "최근 사용한 도구가 없습니다.");
  syncFavoriteButtons();
}

function closeFavoritesMenu() {
  if (!favoritesToggle || !favoritesNavList) return;
  favoritesToggle.setAttribute("aria-expanded", "false");
  favoritesNavList.hidden = true;
}

if (favoritesToggle && favoritesNavList) {
  favoritesToggle.addEventListener("click", () => {
    const isExpanded = favoritesToggle.getAttribute("aria-expanded") === "true";
    favoritesToggle.setAttribute("aria-expanded", String(!isExpanded));
    favoritesNavList.hidden = isExpanded;
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeFavoritesMenu();
});

document.querySelectorAll("[data-favorite]").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest("[data-tool-card]");
    const url = card.dataset.url;
    favorites = favorites.includes(url)
      ? favorites.filter((item) => item !== url)
      : [url, ...favorites];
    writeStringArray(STORAGE_KEYS.favorites, favorites);
    renderDashboard();
  });
});

document.addEventListener("click", (event) => {
  if (!(event.target instanceof Element)) return;

  if (!event.target.closest(".favorites-nav")) closeFavoritesMenu();

  const link = event.target.closest("[data-tool-link]");
  if (!link) return;
  const url = link.getAttribute("href");
  recent = [url, ...recent.filter((item) => item !== url)].slice(0, 5);
  writeStringArray(STORAGE_KEYS.recent, recent);
});

let activeCategory = "all";

function filterTools() {
  if (!searchInput || !resultCount || !emptyState) return;
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  toolCards.forEach((card) => {
    const matchesCategory =
      activeCategory === "all" || card.dataset.category === activeCategory;
    const searchable = [
      card.dataset.title,
      card.dataset.description,
      card.dataset.keywords,
    ]
      .join(" ")
      .toLowerCase();
    const matchesQuery = !query || searchable.includes(query);
    const visible = matchesCategory && matchesQuery;
    card.hidden = !visible;
    if (visible) visibleCount += 1;
  });

  resultCount.textContent = `${visibleCount}개 콘텐츠`;
  emptyState.hidden = visibleCount !== 0;
}

if (searchInput) {
  searchInput.addEventListener("input", filterTools);
}

categoryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    categoryButtons.forEach((item) => {
      item.setAttribute("aria-pressed", String(item === button));
    });
    filterTools();
  });
});

renderDashboard();
filterTools();
