import { redirects, assetRoutes } from "../packages/content/routes.mjs";

const NEWS_FEED_BASE = "https://news.google.com/rss";
const OPENAI_SUMMARY_MODEL = "gpt-4o-mini";

function repairMojibake(value) {
  if (![...value].every((character) => character.charCodeAt(0) <= 255)) {
    return value;
  }
  try {
    const encoded = [...value]
      .map((character) => `%${character.charCodeAt(0).toString(16).padStart(2, "0")}`)
      .join("");
    return decodeURIComponent(encoded);
  } catch {
    return value;
  }
}

async function summarizeResponse(request, env) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "요청 데이터를 읽을 수 없습니다." }, { status: 400 });
  }

  const text = typeof payload.text === "string" ? payload.text.trim() : "";
  if (!text) {
    return Response.json({ error: "요약할 글을 입력해 주세요." }, { status: 400 });
  }
  if (text.length > 20000) {
    return Response.json({ error: "글은 최대 20,000자까지 입력할 수 있습니다." }, { status: 400 });
  }
  const apiKey = env.OPENAI_API_KEY?.trim();
  if (!apiKey) {
    return Response.json(
      { error: "AI 요약 서비스가 아직 설정되지 않았습니다." },
      { status: 503 },
    );
  }

  const keyHashBuffer = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(apiKey),
  );
  const keyFingerprint = [...new Uint8Array(keyHashBuffer)]
    .slice(0, 6)
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");

  try {
    const upstream = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: OPENAI_SUMMARY_MODEL,
        instructions:
          "사용자가 제공한 한국어 문서를 핵심만 정확하게 요약하세요. 원문에 없는 사실을 추가하지 말고, 요약은 5개 이내의 핵심 문장으로 작성하세요. 핵심 키워드는 3~8개를 한국어로 제공하세요.",
        input: [
          {
            role: "developer",
            content: [
              {
                type: "input_text",
                text: "다음 형식의 JSON만 응답하세요: {\"summary\":\"요약\",\"keywords\":[\"키워드\"]}",
              },
            ],
          },
          {
            role: "user",
            content: [{ type: "input_text", text }],
          },
        ],
        text: { format: { type: "text" } },
      }),
      signal: AbortSignal.timeout(30000),
    });

    if (!upstream.ok) {
      const errorText = await upstream.text();
      console.error("OpenAI summarize failed", upstream.status, errorText);
      let providerMessage = errorText.slice(0, 300);
      try {
        providerMessage = JSON.parse(errorText)?.error?.message || providerMessage;
      } catch {}
      return Response.json(
        {
          error: "AI 요약을 완료하지 못했습니다.",
          providerStatus: upstream.status,
          providerStatusText: upstream.statusText,
          providerMessage,
          keyFingerprint,
        },
        { status: 502 },
      );
    }

    const result = JSON.parse(await upstream.text());
    const content =
      result.output_text ||
      result.output
        ?.find((item) => item.type === "message")
        ?.content?.find((item) => item.type === "output_text")?.text;
    const parsed =
      typeof content === "string"
        ? JSON.parse(repairMojibake(content))
        : content;
    if (
      typeof parsed?.summary !== "string" ||
      !Array.isArray(parsed?.keywords)
    ) {
      throw new Error("Invalid OpenAI summary response");
    }

    return Response.json(
      {
        summary: repairMojibake(parsed.summary.trim()),
        keywords: parsed.keywords
          .filter((keyword) => typeof keyword === "string")
          .map((keyword) => repairMojibake(keyword.trim()))
          .filter(Boolean)
          .slice(0, 8),
      },
      {
        headers: {
          "Cache-Control": "no-store",
          "Content-Type": "application/json; charset=utf-8",
          "X-Content-Type-Options": "nosniff",
        },
      },
    );
  } catch (error) {
    console.error("Summarize request failed", error);
    return Response.json(
      { error: "AI 요약 서버에 연결하지 못했습니다." },
      { status: 502 },
    );
  }
}

function decodeXml(value) {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .trim();
}

function extractTag(xml, tag) {
  const match = xml.match(new RegExp(`<${tag}(?:\\s[^>]*)?>([\\s\\S]*?)</${tag}>`, "i"));
  return match ? decodeXml(match[1]) : "";
}

function parseNewsFeed(xml) {
  const items = [...xml.matchAll(/<item(?:\s[^>]*)?>([\s\S]*?)<\/item>/gi)];
  return items.slice(0, 20).map((match) => {
    const item = match[1];
    const sourceMatch = item.match(/<source(?:\s[^>]*)?>([\s\S]*?)<\/source>/i);
    return {
      title: extractTag(item, "title"),
      link: extractTag(item, "link"),
      publishedAt: extractTag(item, "pubDate"),
      source: sourceMatch ? decodeXml(sourceMatch[1]) : "",
    };
  }).filter((item) => item.title && item.link);
}

async function newsResponse(requestUrl) {
  const query = (requestUrl.searchParams.get("q") || "").trim();
  if (query.length > 80) {
    return Response.json({ error: "검색어는 80자 이내로 입력해 주세요." }, { status: 400 });
  }

  const cacheKey = new Request(
    new URL(`/api/news-cache?q=${encodeURIComponent(query)}`, requestUrl.origin),
  );
  const cache = globalThis.caches?.default;
  if (cache) {
    const cached = await cache.match(cacheKey);
    if (cached) return cached;
  }

  const feedUrl = new URL(NEWS_FEED_BASE);
  const searchQuery = query || "한국";
  feedUrl.pathname = "/rss/search";
  feedUrl.searchParams.set("q", searchQuery);
  feedUrl.searchParams.set("hl", "ko");
  feedUrl.searchParams.set("gl", "KR");
  feedUrl.searchParams.set("ceid", "KR:ko");

  try {
    const upstream = await fetch(feedUrl.toString(), {
      headers: { "User-Agent": "CHLAB-News-Content/1.0" },
      signal: AbortSignal.timeout(8000),
    });
    if (!upstream.ok) {
      return Response.json({ error: "뉴스 정보를 불러오지 못했습니다." }, { status: 502 });
    }

    const items = parseNewsFeed(await upstream.text());
    const response = Response.json(
      { items, query: searchQuery, source: "Google News RSS" },
      {
        headers: {
          "Cache-Control": "public, max-age=300, s-maxage=300",
          "X-Content-Type-Options": "nosniff",
        },
      },
    );
    if (cache) {
      await cache.put(cacheKey, response.clone());
    }
    return response;
  } catch {
    return Response.json({ error: "뉴스 서버에 연결하지 못했습니다." }, { status: 502 });
  }
}

function normalizePath(pathname) {
  if (pathname === "/") return pathname;
  return pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
}

function redirectResponse(requestUrl, destination) {
  const target = new URL(destination, requestUrl.origin);
  target.search = requestUrl.search;
  return Response.redirect(target.toString(), 301);
}

function addSecurityHeaders(response) {
  const headers = new Headers(response.headers);
  headers.set("X-Content-Type-Options", "nosniff");
  headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  headers.set("Permissions-Policy", "camera=(self), geolocation=()");
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default {
  async fetch(request, env) {
    const requestUrl = new URL(request.url);
    const pathname = normalizePath(requestUrl.pathname);

    if (pathname === "/api/summarize") {
      if (request.method !== "POST") {
        return Response.json({ error: "POST 요청만 지원합니다." }, { status: 405 });
      }
      return summarizeResponse(request, env);
    }

    if (pathname === "/api/news") {
      if (request.method !== "GET") {
        return Response.json({ error: "GET 요청만 지원합니다." }, { status: 405 });
      }
      return newsResponse(requestUrl);
    }

    const redirect = redirects.get(pathname);

    if (redirect) {
      return redirectResponse(requestUrl, redirect);
    }

    const assetPath = assetRoutes.get(pathname) || pathname;
    const assetUrl = new URL(assetPath, requestUrl.origin);
    const assetRequest = new Request(assetUrl, request);
    let response = await env.ASSETS.fetch(assetRequest);

    if (response.status === 404 && !pathname.split("/").pop().includes(".")) {
      const indexRequest = new Request(new URL("/index.html", requestUrl.origin), request);
      response = await env.ASSETS.fetch(indexRequest);
    }

    if (pathname === "/404") {
      const headers = new Headers(response.headers);
      headers.set("X-Content-Type-Options", "nosniff");
      headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
      headers.set("Permissions-Policy", "camera=(self), geolocation=()");
      return new Response(response.body, {
        status: 404,
        statusText: "Not Found",
        headers,
      });
    }

    return addSecurityHeaders(response);
  },
};
