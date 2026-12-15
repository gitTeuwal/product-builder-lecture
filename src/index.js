const redirects = new Map([
  ["/index.html", "/"],
  ["/lotto.html", "/lotto"],
  ["/guide", "/lotto/guide"],
  ["/guide.html", "/lotto/guide"],
  ["/probability", "/lotto/probability"],
  ["/probability.html", "/lotto/probability"],
  ["/number-guide", "/lotto/number-guide"],
  ["/number-guide.html", "/lotto/number-guide"],
  ["/responsible-use", "/lotto/responsible-use"],
  ["/responsible-use.html", "/lotto/responsible-use"],
  ["/faq", "/lotto/faq"],
  ["/faq.html", "/lotto/faq"],
  ["/animal-test.html", "/animal-test"],
  ["/about.html", "/about"],
  ["/privacy.html", "/privacy"],
  ["/terms.html", "/terms"],
  ["/contact.html", "/contact"],
  ["/404.html", "/404"],
]);

const assetRoutes = new Map([
  ["/", "/index.html"],
  ["/main", "/main.html"],
  ["/tools", "/tools.html"],
  ["/tools/ai-prompt", "/tools/ai-prompt.html"],
  ["/tools/text-count", "/tools/text-count.html"],
  ["/tools/percent", "/tools/percent.html"],
  ["/tools/date-diff", "/tools/date-diff.html"],
  ["/tools/password", "/tools/password.html"],
  ["/lotto", "/lotto.html"],
  ["/lotto/guide", "/lotto/guide.html"],
  ["/lotto/probability", "/lotto/probability.html"],
  ["/lotto/number-guide", "/lotto/number-guide.html"],
  ["/lotto/responsible-use", "/lotto/responsible-use.html"],
  ["/lotto/faq", "/lotto/faq.html"],
  ["/animal-test", "/animal-test.html"],
  ["/about", "/about.html"],
  ["/privacy", "/privacy.html"],
  ["/terms", "/terms.html"],
  ["/contact", "/contact.html"],
  ["/404", "/404.html"],
]);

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
      return new Response(response.body, {
        status: 404,
        statusText: "Not Found",
        headers,
      });
    }

    return addSecurityHeaders(response);
  },
};
