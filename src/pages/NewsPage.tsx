import { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

interface NewsItem {
  title: string;
  link: string;
  publishedAt: string;
  source: string;
}

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("ko-KR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function NewsPage() {
  const [query, setQuery] = useState("");
  const [items, setItems] = useState<NewsItem[]>([]);
  const [status, setStatus] = useState("뉴스 정보를 불러오는 중입니다...");
  const [loading, setLoading] = useState(true);

  async function loadNews(searchQuery = "") {
    setLoading(true);
    setItems([]);
    try {
      const url = new URL("/api/news", window.location.origin);
      if (searchQuery) url.searchParams.set("q", searchQuery);
      const response = await fetch(url);
      const data = (await response.json()) as { items?: NewsItem[]; error?: string };
      if (!response.ok) throw new Error(data.error || "뉴스를 불러오지 못했습니다.");
      setItems(data.items || []);
      setStatus(
        searchQuery
          ? `"${searchQuery}" 검색 결과 ${(data.items || []).length}건을 불러왔습니다.`
          : "최근 한국 뉴스 목록을 불러왔습니다.",
      );
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "뉴스를 불러오지 못했습니다.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadNews();
  }, []);

  return (
    <>
      <Header variant="utility" />
      <main id="main-content">
        <section className="utility-hero">
          <p className="eyebrow">최신 정보 · 키워드 검색</p>
          <h1>뉴스 정보를 빠르게 찾아보세요</h1>
          <p>관심 있는 키워드로 최신 뉴스 목록을 검색하거나 주요 뉴스의 최근 헤드라인을 확인할 수 있습니다.</p>
        </section>
        <section className="utility-panel news-panel" aria-labelledby="news-heading">
          <div className="utility-panel-heading">
            <p className="section-kicker">Google News RSS</p>
            <h2 id="news-heading">뉴스 검색</h2>
            <p>검색어는 Google News RSS의 키워드 조건으로 전달됩니다. 한국어 또는 영어 키워드로 검색하며, 최대 80자까지 입력할 수 있습니다. 검색어가 없으면 최근 한국 뉴스를 조회합니다.</p>
            <button className="button" type="button" disabled={loading} onClick={() => { setQuery(""); void loadNews(); }}>오늘의 주요 뉴스 보기</button>
          </div>
          <form className="utility-form" onSubmit={(event) => { event.preventDefault(); void loadNews(query.trim()); }}>
            <label htmlFor="news-query">검색어</label>
            <input id="news-query" type="search" maxLength={80} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="예: 인공지능, 경제, 스포츠" />
            <button className="button" type="submit" disabled={loading}>뉴스 검색</button>
            <p className="utility-status" role="status" aria-live="polite">{status}</p>
          </form>
        </section>
        <section className="news-results" aria-labelledby="news-results-heading">
          <div className="news-results-heading">
            <div><p className="section-kicker">검색 결과</p><h2 id="news-results-heading">최근 뉴스</h2></div>
            <span>{items.length ? `${items.length}건` : ""}</span>
          </div>
          <div className="news-list" aria-live="polite">
            {items.length === 0 && !loading && (
              <p className="news-empty">
                검색 결과가 없습니다. 다른 키워드나 더 일반적인 단어로 다시 검색해 주세요.
              </p>
            )}
            {items.map((item) => (
              <article className="news-item" key={`${item.link}-${item.title}`}>
                <span className="news-source">{item.source || "뉴스 제공처"}</span>
                <h3><a href={item.link} target="_blank" rel="noopener noreferrer">{item.title}</a></h3>
                <time>{formatDate(item.publishedAt)}</time>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default NewsPage;
