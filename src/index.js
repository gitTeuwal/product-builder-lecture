import { redirects, assetRoutes } from "../packages/content/routes.mjs";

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

async function addNaverVerification(response) {
  const contentType = response.headers.get("Content-Type") || "";
  if (!contentType.includes("text/html")) return response;

  const html = await response.text();
  if (html.includes('name="naver-site-verification"')) return response;

  const verificationMeta =
    '<meta name="naver-site-verification" content="f14a3afbf4fd35f88864b9ebdaca3397bf2e321d" />';
  if (!/<\/head>/i.test(html)) return response;

  const headers = new Headers(response.headers);
  headers.delete("Content-Length");
  return new Response(html.replace(/<\/head>/i, `${verificationMeta}\n</head>`), {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default {
  async fetch(request, env) {
    const requestUrl = new URL(request.url);
    const pathname = normalizePath(requestUrl.pathname);
    const redirect = redirects.get(pathname);

    if (redirect) {
      return redirectResponse(requestUrl, redirect);
    }

    const assetPath = assetRoutes.get(pathname) || pathname;
    const assetUrl = new URL(assetPath, requestUrl.origin);
    const assetRequest = new Request(assetUrl, request);
    const response = await env.ASSETS.fetch(assetRequest);

    if (pathname === "/404") {
      const headers = new Headers(response.headers);
      headers.set("X-Content-Type-Options", "nosniff");
      headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
      headers.set("Permissions-Policy", "camera=(self), geolocation=()");
      response = new Response(response.body, {
        status: 404,
        statusText: "Not Found",
        headers,
      });
    }

    return addSecurityHeaders(await addNaverVerification(response));
  },
};
