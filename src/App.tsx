import { Navigate, Route, Routes } from "react-router-dom";
import StaticPage from "./components/StaticPage";
import NewsPage from "./pages/NewsPage";
import TextSummaryPage from "./pages/TextSummaryPage";
import { content as homeContent, sourceHtml as homeSource } from "./content/home";
import { content as mainContent } from "./content/main";
import { content as toolsContent } from "./content/tools";
import { content as aiPromptContent } from "./content/tools-ai-prompt";
import { content as textCountContent } from "./content/tools-text-count";
import { content as percentContent } from "./content/tools-percent";
import { content as dateDiffContent } from "./content/tools-date-diff";
import { content as passwordContent } from "./content/tools-password";
import { content as lottoContent } from "./content/lotto";
import { content as lottoGuideContent } from "./content/lotto-guide";
import { content as lottoProbabilityContent } from "./content/lotto-probability";
import { content as lottoNumberGuideContent } from "./content/lotto-number-guide";
import { content as lottoResponsibleContent } from "./content/lotto-responsible-use";
import { content as lottoFaqContent } from "./content/lotto-faq";
import { content as sajuContent } from "./content/saju";
import { content as ageContent } from "./content/age-zodiac";
import { content as aboutContent } from "./content/about";
import { content as contactContent } from "./content/contact";
import { content as privacyContent } from "./content/privacy";
import { content as termsContent } from "./content/terms";
import { content as animalContent, sourceHtml as animalSource } from "./content/animal-test";
import { content as notFoundContent } from "./content/not-found";

function App() {
  return (
    <Routes>
      <Route path="/" element={<StaticPage content={homeContent} sourceHtml={homeSource} header="chlab" footer="chlab" legacyScript="app" />} />
      <Route path="/main" element={<StaticPage content={mainContent} header="main" footer="chlab" />} />
      <Route path="/tools" element={<StaticPage content={toolsContent} header="utility" footer="chlab" legacyScript="utility" />} />
      <Route path="/tools/ai-prompt" element={<StaticPage content={aiPromptContent} header="utility" footer="chlab" legacyScript="utility" />} />
      <Route path="/tools/text-count" element={<StaticPage content={textCountContent} header="utility" footer="chlab" legacyScript="utility" />} />
      <Route path="/tools/percent" element={<StaticPage content={percentContent} header="utility" footer="chlab" legacyScript="utility" />} />
      <Route path="/tools/date-diff" element={<StaticPage content={dateDiffContent} header="utility" footer="chlab" legacyScript="utility" />} />
      <Route path="/tools/password" element={<StaticPage content={passwordContent} header="utility" footer="chlab" legacyScript="utility" />} />
      <Route path="/lotto" element={<StaticPage content={lottoContent} header="lotto" footer="lotto" legacyScript="lotto" />} />
      <Route path="/lotto/guide" element={<StaticPage content={lottoGuideContent} header="lotto" footer="lotto" legacyScript="script" />} />
      <Route path="/lotto/probability" element={<StaticPage content={lottoProbabilityContent} header="lotto" footer="lotto" legacyScript="script" />} />
      <Route path="/lotto/number-guide" element={<StaticPage content={lottoNumberGuideContent} header="lotto" footer="lotto" legacyScript="script" />} />
      <Route path="/lotto/responsible-use" element={<StaticPage content={lottoResponsibleContent} header="lotto" footer="lotto" legacyScript="script" />} />
      <Route path="/lotto/faq" element={<StaticPage content={lottoFaqContent} header="lotto" footer="lotto" legacyScript="script" />} />
      <Route path="/saju" element={<StaticPage content={sajuContent} header="utility" footer="chlab" legacyScript="saju" />} />
      <Route path="/age-zodiac" element={<StaticPage content={ageContent} header="utility" footer="chlab" legacyScript="age" />} />
      <Route path="/about" element={<StaticPage content={aboutContent} header="chlab" footer="chlab" legacyScript="script" />} />
      <Route path="/contact" element={<StaticPage content={contactContent} header="chlab" footer="chlab" legacyScript="script" />} />
      <Route path="/privacy" element={<StaticPage content={privacyContent} header="chlab" footer="chlab" legacyScript="script" />} />
      <Route path="/terms" element={<StaticPage content={termsContent} header="chlab" footer="chlab" legacyScript="script" />} />
      <Route path="/animal-test" element={<StaticPage content={animalContent} sourceHtml={animalSource} header="chlab" footer="none" executeScripts />} />
      <Route path="/news" element={<NewsPage />} />
      <Route path="/tools/text-summary" element={<TextSummaryPage />} />
      <Route path="/404" element={<StaticPage content={notFoundContent} header="chlab" footer="chlab" />} />
      <Route path="/index.html" element={<Navigate to="/" replace />} />
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  );
}

export default App;
