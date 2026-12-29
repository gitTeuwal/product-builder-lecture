import { useEffect } from "react";
import Header from "./Header";
import Footer from "./Footer";

type LegacyScript = "app" | "utility" | "age" | "saju" | "lotto" | "script";

interface StaticPageProps {
  content: string;
  sourceHtml?: string;
  header?: "chlab" | "utility" | "main" | "lotto" | "content";
  footer?: "chlab" | "lotto" | "content" | "none";
  legacyScript?: LegacyScript;
  executeScripts?: boolean;
}

const legacyImports: Record<LegacyScript, () => Promise<unknown>> = {
  app: () => import("../legacy/app.js"),
  utility: () => import("../legacy/utility.js"),
  age: () => import("../legacy/age.js"),
  saju: () => import("../legacy/saju.js"),
  lotto: () => import("../legacy/lotto.js"),
  script: () => import("../legacy/script.js"),
};

function StaticPage({
  content,
  sourceHtml,
  header = "chlab",
  footer = "chlab",
  legacyScript,
  executeScripts = false,
}: StaticPageProps) {
  useEffect(() => {
    if (legacyScript) void legacyImports[legacyScript]();
  }, [legacyScript]);

  useEffect(() => {
    if (!executeScripts || !sourceHtml) return;

    const template = document.createElement("template");
    template.innerHTML = sourceHtml;
    const scripts = [...template.content.querySelectorAll("script")];
    const appended: HTMLScriptElement[] = [];

    void (async () => {
      for (const source of scripts) {
        const script = document.createElement("script");
        script.textContent = source.textContent;
        if (source.src) {
          script.src = source.src;
          await new Promise<void>((resolve, reject) => {
            script.onload = () => resolve();
            script.onerror = () => reject();
            document.body.append(script);
            appended.push(script);
          });
        } else {
          document.body.append(script);
          appended.push(script);
        }
      }
    })();

    return () => {
      appended.forEach((script) => script.remove());
    };
  }, [executeScripts, sourceHtml]);

  return (
    <>
      <Header variant={header} />
      <main id="main-content" dangerouslySetInnerHTML={{ __html: content }} />
      {footer !== "none" && <Footer variant={footer} />}
    </>
  );
}

export default StaticPage;
