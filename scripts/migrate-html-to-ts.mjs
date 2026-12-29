import { mkdir, readFile, writeFile } from "node:fs/promises";
import { basename, join } from "node:path";

const root = process.cwd();
const mappings = [
  ["packages/content/home/pages/home.html", "home"],
  ["packages/content/main/pages/main.html", "main"],
  ["packages/content/tools/pages/tools.html", "tools"],
  ["packages/content/tools/pages/tools-ai-prompt.html", "tools-ai-prompt"],
  ["packages/content/tools/pages/tools-text-count.html", "tools-text-count"],
  ["packages/content/tools/pages/tools-percent.html", "tools-percent"],
  ["packages/content/tools/pages/tools-date-diff.html", "tools-date-diff"],
  ["packages/content/tools/pages/tools-password.html", "tools-password"],
  ["packages/content/lotto/pages/lotto.html", "lotto"],
  ["packages/content/lotto/pages/lotto-guide.html", "lotto-guide"],
  ["packages/content/lotto/pages/lotto-probability.html", "lotto-probability"],
  ["packages/content/lotto/pages/lotto-number-guide.html", "lotto-number-guide"],
  ["packages/content/lotto/pages/lotto-responsible-use.html", "lotto-responsible-use"],
  ["packages/content/lotto/pages/lotto-faq.html", "lotto-faq"],
  ["packages/content/saju/pages/saju.html", "saju"],
  ["packages/content/age/pages/age-zodiac.html", "age-zodiac"],
  ["packages/content/info/pages/about.html", "about"],
  ["packages/content/info/pages/contact.html", "contact"],
  ["packages/content/info/pages/privacy.html", "privacy"],
  ["packages/content/info/pages/terms.html", "terms"],
  ["packages/content/animal/pages/animal-test.html", "animal-test"],
  ["packages/content/system/pages/404.html", "not-found"],
];

function extractMain(html) {
  const match = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  return match ? match[1].trim() : "";
}

const newsCard = `
          <article
            class="tool-card"
            data-tool-card
            data-category="news"
            data-title="뉴스 정보 조회"
            data-description="키워드로 최신 뉴스 검색"
            data-keywords="뉴스 최신 뉴스 검색 헤드라인 키워드"
            data-url="/news"
          >
            <div class="tool-card-top">
              <span class="tool-icon" aria-hidden="true">NEWS</span>
              <span class="badge">뉴스</span>
            </div>
            <h3>뉴스 정보 조회</h3>
            <p>키워드로 최신 뉴스를 검색하고 주요 헤드라인을 확인합니다.</p>
            <div class="card-actions">
              <a href="/news" data-tool-link>콘텐츠 열기</a>
              <button type="button" data-favorite aria-label="뉴스 정보 조회 즐겨찾기" aria-pressed="false">☆</button>
            </div>
          </article>
`;

const workTitles = new Set([
  "긴 글 핵심 요약",
  "AI 프롬프트 제작기",
  "글자수 세기",
  "퍼센트 계산기",
  "날짜 차이 계산기",
  "비밀번호 생성기",
]);
const entertainmentTitles = new Set([
  "로또 번호 추첨",
  "만 나이·띠·별자리 계산기",
  "사주 풀이",
]);
const newsTitles = new Set(["뉴스 정보 조회"]);

function classifyCards(html) {
  return html.replace(
    /<article\s+class="tool-card"[\s\S]*?<\/article>/g,
    (card) => {
      const title = card.match(/data-title="([^"]+)"/)?.[1] ?? "";
      const category = card.match(/data-category="([^"]+)"/)?.[1];

      if (category === "guide" || category === "info") return "";
      if (workTitles.has(title)) {
        return card
          .replace(/data-category="[^"]+"/, 'data-category="work"')
          .replace(
            /<span class="badge[^"]*">[^<]*<\/span>/,
            '<span class="badge">업무</span>',
          );
      }
      if (entertainmentTitles.has(title)) {
        return card
          .replace(
            /data-category="[^"]+"/,
            'data-category="entertainment"',
          )
          .replace(
            /<span class="badge[^"]*">[^<]*<\/span>/,
            '<span class="badge">엔터테인먼트</span>',
          );
      }
      if (newsTitles.has(title)) {
        return card
          .replace(/data-category="[^"]+"/, 'data-category="news"')
          .replace(
            /<span class="badge[^"]*">[^<]*<\/span>/,
            '<span class="badge">뉴스</span>',
          );
      }
      return card;
    },
  );
}

await mkdir(join(root, "src", "content"), { recursive: true });

for (const [source, name] of mappings) {
  const html = await readFile(join(root, source), "utf8");
  let content = extractMain(html);

  if (name === "home") {
    content = classifyCards(content);
    content = content.replace(
      /(\s*)<\/div>\r?\n\s*<p class="empty-state" id="empty-state" hidden>/,
      `${newsCard}$1</div>\r\n        <p class="empty-state" id="empty-state" hidden>`,
    );
    content = content.replace(
      /(<p id="result-count"[^>]*>)[^<]*(<\/p>)/,
      "$1" + "10개 콘텐츠" + "$2",
    );
    content = content.replace(
      /<button type="button" data-category="content"[^>]*>콘텐츠<\/button>/,
      '<button type="button" data-category="work" aria-pressed="false">업무</button>\n          <button type="button" data-category="entertainment" aria-pressed="false">엔터테인먼트</button>\n          <button type="button" data-category="news" aria-pressed="false">뉴스</button>',
    );
    content = content.replace(
      /<button type="button" data-category="guide"[^>]*>가이드<\/button>\s*/g,
      "",
    );
    content = content.replace(
      /<button type="button" data-category="info"[^>]*>안내<\/button>\s*/g,
      "",
    );
  }

  const moduleSource =
    `export const content = ${JSON.stringify(content)};\n` +
    `export const sourceHtml = ${JSON.stringify(html)};\n`;
  await writeFile(join(root, "src", "content", `${name}.ts`), moduleSource);
  console.log(`Migrated ${basename(source)} -> src/content/${name}.ts`);
}
