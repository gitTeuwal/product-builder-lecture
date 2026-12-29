import { redirects as homeRedirects, assetRoutes as homeRoutes } from "./home/routes.mjs";
import { redirects as mainRedirects, assetRoutes as mainRoutes } from "./main/routes.mjs";
import { redirects as toolsRedirects, assetRoutes as toolsRoutes } from "./tools/routes.mjs";
import { redirects as lottoRedirects, assetRoutes as lottoRoutes } from "./lotto/routes.mjs";
import { redirects as sajuRedirects, assetRoutes as sajuRoutes } from "./saju/routes.mjs";
import { redirects as ageRedirects, assetRoutes as ageRoutes } from "./age/routes.mjs";
import { redirects as infoRedirects, assetRoutes as infoRoutes } from "./info/routes.mjs";
import { redirects as systemRedirects, assetRoutes as systemRoutes } from "./system/routes.mjs";
import { redirects as newsRedirects, assetRoutes as newsRoutes } from "./news/routes.mjs";

export const redirects = new Map([
  ...homeRedirects,
  ...mainRedirects,
  ...toolsRedirects,
  ...lottoRedirects,
  ...sajuRedirects,
  ...ageRedirects,
  ...infoRedirects,
  ...systemRedirects,
  ...newsRedirects,
]);

export const assetRoutes = new Map([
  ...homeRoutes,
  ...mainRoutes,
  ...toolsRoutes,
  ...lottoRoutes,
  ...sajuRoutes,
  ...ageRoutes,
  ...infoRoutes,
  ...systemRoutes,
  ...newsRoutes,
]);
