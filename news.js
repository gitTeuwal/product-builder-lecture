const newsForm = document.getElementById("news-search-form");
const newsQuery = document.getElementById("news-query");
const newsStatus = document.getElementById("news-status");
const newsList = document.getElementById("news-list");
const newsCount = document.getElementById("news-result-count");
const topStoriesButton = document.getElementById("news-top-stories");

function setLoading(isLoading) {
  newsStatus.textContent = isLoading ? "뉴스 정보를 불러오는 중입니다..." : "";
  newsForm.querySelector('button[type="submit"]').disabled = isLoading;
  topStoriesButton.disabled = isLoading;
}

function formatPublishedDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("ko-KR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function renderNews(items) {
  newsList.replaceChildren();
  newsCount.textContent = items.length ? `${items.length}건` : "";

  if (!items.length) {
    const empty = document.createElement("p");
    empty.className = "news-empty";
    empty.textContent = "검색 결과가 없습니다. 다른 키워드로 다시 검색해 주세요.";
    newsList.append(empty);
    return;
  }

  items.forEach((item) => {
    const article = document.createElement("article");
    article.className = "news-item";

    const source = document.createElement("span");
    source.className = "news-source";
    source.textContent = item.source || "뉴스 제공처";

    const title = document.createElement("h3");
    const link = document.createElement("a");
    link.href = item.link;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = item.title;
    title.append(link);

    const published = document.createElement("time");
    published.textContent = formatPublishedDate(item.publishedAt);

    article.append(source, title, published);
    newsList.append(article);
  });
}

async function loadNews(query = "") {
  setLoading(true);
  newsList.replaceChildren();
  newsCount.textContent = "";

  try {
    const url = new URL("/api/news", window.location.origin);
    if (query) url.searchParams.set("q", query);
    const response = await fetch(url);
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "뉴스를 불러오지 못했습니다.");
    renderNews(data.items || []);
    newsStatus.textContent = query
      ? `"${query}" 검색 결과를 불러왔습니다.`
      : "오늘의 주요 뉴스 목록을 불러왔습니다.";
  } catch (error) {
    newsStatus.textContent =
      error instanceof Error ? error.message : "뉴스를 불러오지 못했습니다.";
  } finally {
    setLoading(false);
  }
}

newsForm.addEventListener("submit", (event) => {
  event.preventDefault();
  loadNews(newsQuery.value.trim());
});

topStoriesButton.addEventListener("click", () => {
  newsQuery.value = "";
  loadNews();
});

loadNews();
