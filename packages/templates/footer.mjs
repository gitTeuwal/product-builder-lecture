export function renderFooter(variant) {
  if (variant === "chlab") {
    return `
      <footer class="site-footer">
        <div class="footer-grid">
          <div>
            <a class="brand footer-brand" href="/">
              <span class="brand-mark" aria-hidden="true">CH</span>
              <span>LAB</span>
            </a>
            <p>일상과 업무에 필요한 무료 콘텐츠를 브라우저에서 바로 이용할 수 있습니다.</p>
          </div>
          <div>
            <strong>콘텐츠</strong>
            <a href="/main">전체 콘텐츠 보기</a>
            <a href="/tools">도구 키트</a>
          </div>
          <div>
            <strong>안내</strong>
            <a href="/lotto/probability">로또 확률 이해</a>
            <a href="/lotto/guide">로또 가이드</a>
            <a href="/lotto/faq">FAQ</a>
          </div>
          <div>
            <strong>운영</strong>
            <a href="/about">소개</a>
            <a href="/privacy">개인정보처리방침</a>
            <a href="/terms">이용약관</a>
            <a href="/contact">문의하기</a>
          </div>
        </div>
        <p class="footer-note">
          CH LAB은 사용자 입력을 서버로 전송하지 않는 브라우저 기반 도구를 우선합니다.
        </p>
      </footer>`;
  }

  if (variant === "lotto") {
    return `
      <footer class="site-footer">
        <nav aria-label="하단 메뉴">
          <a href="/lotto">번호 추첨</a>
          <a href="/lotto/guide">이용 안내</a>
          <a href="/about">소개</a>
          <a href="/privacy">개인정보처리방침</a>
          <a href="/terms">이용약관</a>
          <a href="/contact">문의하기</a>
        </nav>
        <p class="footer-note">
          생성한 번호는 무작위 조합이며 당첨을 보장하지 않습니다.
        </p>
      </footer>`;
  }

  if (variant === "content") {
    return `
      <footer class="site-footer">
        <nav aria-label="하단 메뉴">
          <a href="/">홈</a>
          <a href="/lotto">번호 추첨</a>
          <a href="/lotto/guide">이용 안내</a>
          <a href="/about">소개</a>
          <a href="/privacy">개인정보처리방침</a>
          <a href="/terms">이용약관</a>
          <a href="/contact">문의하기</a>
        </nav>
      </footer>`;
  }

  return "";
}
