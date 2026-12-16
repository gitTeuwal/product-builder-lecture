export function renderHeader(variant) {
  if (variant === "main") {
    return `
      <header class="site-header">
        <div class="header-inner">
          <a class="brand" href="/" aria-label="CH LAB 홈">
            <span class="brand-mark" aria-hidden="true">CH</span>
            <span>LAB</span>
          </a>
          <button
            class="menu-toggle"
            id="menu-toggle"
            type="button"
            aria-label="메뉴 열기"
            aria-expanded="false"
            aria-controls="primary-nav"
          >
            <span></span><span></span><span></span>
          </button>
          <nav class="primary-nav" id="primary-nav" aria-label="주요 메뉴">
            <a href="/main" aria-current="page">메인</a>
            <a href="#content-cards">전체 콘텐츠</a>
            <a href="/tools">도구 키트</a>
            <a href="/about">소개</a>
          </nav>
          <button
            class="theme-toggle"
            id="theme-toggle"
            type="button"
            aria-label="다크 모드로 전환"
            aria-pressed="false"
          >
            <span aria-hidden="true">☾</span>
          </button>
        </div>
      </header>`;
  }

  if (variant === "chlab") {
    return `
      <header class="site-header">
        <div class="header-inner">
          <a class="brand" href="/" aria-label="CH LAB 홈">
            <span class="brand-mark" aria-hidden="true">CH</span>
            <span>LAB</span>
          </a>
          <button
            class="menu-toggle"
            id="menu-toggle"
            type="button"
            aria-label="메뉴 열기"
            aria-expanded="false"
            aria-controls="primary-nav"
          >
            <span></span><span></span><span></span>
          </button>
          <nav class="primary-nav" id="primary-nav" aria-label="주요 메뉴">
            <a href="/" aria-current="page">홈</a>
            <a href="/main">메인</a>
            <a href="#tool-search">도구 검색</a>
            <a href="#popular-tools">인기 도구</a>
            <a href="#guides">가이드</a>
            <div class="favorites-nav">
              <button
                class="favorites-nav-toggle"
                id="favorites-toggle"
                type="button"
                aria-expanded="false"
                aria-controls="favorites-nav-list"
              >
                즐겨찾기
              </button>
              <div
                class="favorites-nav-list"
                id="favorites-nav-list"
                hidden
              ></div>
            </div>
            <a href="/about">소개</a>
          </nav>
          <button
            class="theme-toggle"
            id="theme-toggle"
            type="button"
            aria-label="다크 모드로 전환"
            aria-pressed="false"
          >
            <span aria-hidden="true">☾</span>
          </button>
        </div>
      </header>`;
  }

  if (variant === "lotto") {
    return `
      <header class="topbar">
        <a class="brand" href="/" aria-label="CH LAB 홈">
          <span class="brand-mark" aria-hidden="true">✦</span>
          CH LAB
        </a>
        <nav class="site-nav" aria-label="주요 메뉴">
          <a href="/">홈</a>
          <a href="/lotto" aria-current="page">로또 추첨</a>
          <a href="/lotto/guide">이용 안내</a>
          <a href="/about">소개</a>
        </nav>
        <div class="topbar-actions">
          <button
            class="theme-toggle"
            id="theme-toggle"
            type="button"
            aria-label="다크 모드로 전환"
            aria-pressed="false"
            title="다크 모드로 전환"
          >
            <span class="theme-icon" aria-hidden="true">☾</span>
          </button>
        </div>
      </header>`;
  }

  if (variant === "utility") {
    return `
      <header class="site-header">
        <div class="header-inner">
          <a class="brand" href="/" aria-label="CH LAB 홈">
            <span class="brand-mark" aria-hidden="true">CH</span>
            <span>LAB</span>
          </a>
          <button
            class="menu-toggle"
            id="menu-toggle"
            type="button"
            aria-label="메뉴 열기"
            aria-expanded="false"
            aria-controls="primary-nav"
          >
            <span></span><span></span><span></span>
          </button>
          <nav class="primary-nav" id="primary-nav" aria-label="주요 메뉴">
            <a href="/">홈</a>
            <a href="/main">메인</a>
            <a href="/tools" aria-current="page">도구 키트</a>
            <a href="/about">소개</a>
          </nav>
          <button
            class="theme-toggle"
            id="theme-toggle"
            type="button"
            aria-label="다크 모드로 전환"
            aria-pressed="false"
          >
            <span aria-hidden="true">☾</span>
          </button>
        </div>
      </header>`;
  }

  if (variant === "content") {
    return `
      <header class="topbar">
        <a class="brand" href="/" aria-label="CH LAB 홈">
          <span class="brand-mark" aria-hidden="true">✦</span>
          CH LAB
        </a>
        <nav class="site-nav" aria-label="주요 메뉴">
          <a href="/">홈</a>
          <a href="/lotto/guide">이용 안내</a>
          <a href="/about">소개</a>
        </nav>
        <div class="topbar-actions">
          <button
            class="theme-toggle"
            id="theme-toggle"
            type="button"
            aria-label="다크 모드로 전환"
            aria-pressed="false"
          >
            <span class="theme-icon" aria-hidden="true">☾</span>
          </button>
        </div>
      </header>`;
  }

  if (variant === "minimal") {
    return `
      <header class="topbar">
        <a class="brand" href="/">
          <span class="brand-mark" aria-hidden="true">✦</span>
          CH LAB
        </a>
      </header>`;
  }

  return "";
}
