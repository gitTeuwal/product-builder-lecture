import { pages as homePages } from "./home/pages.mjs";
import { pages as mainPages } from "./main/pages.mjs";
import { pages as toolsPages } from "./tools/pages.mjs";
import { pages as lottoPages } from "./lotto/pages.mjs";
import { pages as sajuPages } from "./saju/pages.mjs";
import { pages as infoPages } from "./info/pages.mjs";
import { pages as animalPages } from "./animal/pages.mjs";
import { pages as systemPages } from "./system/pages.mjs";

export const pages = [
  ...homePages,
  ...mainPages,
  ...toolsPages,
  ...lottoPages,
  ...sajuPages,
  ...infoPages,
  ...animalPages,
  ...systemPages,
];
