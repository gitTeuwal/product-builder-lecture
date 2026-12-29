import { useMemo, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

const MAX_CHARACTERS = 20000;

function TextSummaryPage() {
  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");
  const [keywords, setKeywords] = useState<string[]>([]);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const characterCount = useMemo(() => text.length, [text]);

  async function summarize() {
    if (!text.trim()) {
      setStatus("요약할 글을 입력해 주세요.");
      return;
    }
    if (text.length > MAX_CHARACTERS) {
      setStatus(`글은 최대 ${MAX_CHARACTERS.toLocaleString("ko-KR")}자까지 입력할 수 있습니다.`);
      return;
    }

    setLoading(true);
    setStatus("AI가 글의 핵심을 요약하는 중입니다...");
    setSummary("");
    setKeywords([]);
    try {
      const response = await fetch("/api/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text }),
      });
      const data = (await response.json()) as {
        summary?: string;
        keywords?: string[];
        error?: string;
      };
      if (!response.ok) {
        throw new Error(data.error || "AI 요약을 완료하지 못했습니다.");
      }
      setSummary(data.summary || "");
      setKeywords(data.keywords || []);
      setStatus("요약과 핵심 키워드를 생성했습니다.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "AI 요약을 완료하지 못했습니다.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Header variant="utility" />
      <main id="main-content">
        <section className="utility-hero">
          <p className="eyebrow">업무 · AI 요약</p>
          <h1>긴 글 핵심 요약</h1>
          <p>복사한 글을 붙여넣으면 AI가 핵심 내용과 주요 키워드를 빠르게 정리합니다.</p>
        </section>

        <section className="utility-panel summary-panel" aria-labelledby="summary-input-heading">
          <div className="utility-panel-heading">
            <p className="section-kicker">원문 입력</p>
            <h2 id="summary-input-heading">요약할 글을 붙여넣으세요</h2>
            <p>최대 20,000자까지 입력할 수 있습니다. 개인정보나 민감한 정보는 입력하지 않는 것을 권장합니다.</p>
          </div>
          <div className="utility-form">
            <label htmlFor="summary-text">긴 글</label>
            <textarea
              id="summary-text"
              rows={14}
              maxLength={MAX_CHARACTERS}
              value={text}
              onChange={(event) => setText(event.target.value)}
              placeholder="요약할 글을 여기에 붙여넣으세요."
            />
            <div className="summary-count" aria-live="polite">
              {characterCount.toLocaleString("ko-KR")} / {MAX_CHARACTERS.toLocaleString("ko-KR")}자
            </div>
            <button className="button" type="button" disabled={loading} onClick={() => void summarize()}>
              {loading ? "요약 중..." : "핵심 요약하기"}
            </button>
            <p className="utility-status" role="status" aria-live="polite">{status}</p>
          </div>
        </section>

        {(summary || keywords.length > 0) && (
          <section className="summary-results" aria-labelledby="summary-result-heading">
            <div className="summary-results-heading">
              <p className="section-kicker">AI 요약 결과</p>
              <h2 id="summary-result-heading">핵심 내용</h2>
            </div>
            {keywords.length > 0 && (
              <div className="keyword-list" aria-label="핵심 키워드">
                {keywords.map((keyword) => <span key={keyword}>{keyword}</span>)}
              </div>
            )}
            {summary && <div className="summary-output">{summary}</div>}
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}

export default TextSummaryPage;
