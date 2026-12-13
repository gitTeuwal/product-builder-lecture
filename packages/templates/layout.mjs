import { renderHeader } from "./header.mjs";
import { renderFooter } from "./footer.mjs";

export function renderLayout({
  htmlAttributes,
  head,
  bodyAttributes,
  mainAttributes,
  content,
  scripts,
  headerVariant,
  footerVariant,
  sourceHeader,
  sourceFooter,
}) {
  const header =
    headerVariant === "source" ? sourceHeader : renderHeader(headerVariant);
  const footer =
    footerVariant === "source" ? sourceFooter : renderFooter(footerVariant);

  return `<!doctype html>
<html${htmlAttributes}>
  <head>${head}</head>
  <body${bodyAttributes}>
    ${header}
    <main${mainAttributes}>${content}</main>
    ${footer}
    ${scripts}
  </body>
</html>
`;
}
