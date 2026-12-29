import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

type HeaderVariant = "chlab" | "utility" | "main" | "lotto" | "content";

interface HeaderProps {
  variant?: HeaderVariant;
}

function Header({ variant = "chlab" }: HeaderProps) {
  const [dark, setDark] = useState(
    () => localStorage.getItem("chlab-theme") === "dark",
  );
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  const toggleTheme = () => {
    setDark((value) => {
      const next = !value;
      localStorage.setItem("chlab-theme", next ? "dark" : "light");
      return next;
    });
  };

  const brand = (
    <Link className="brand" to="/" aria-label="CH LAB 홈">
      <span className="brand-mark" aria-hidden="true">CH</span>
      <span>LAB</span>
    </Link>
  );

  if (variant === "lotto" || variant === "content") {
    return (
      <header className="topbar">
        {brand}
        <nav className="site-nav" aria-label="주요 메뉴">
          <Link to="/">홈</Link>
          <Link to="/lotto">로또 추첨</Link>
          <Link to="/lotto/guide">이용 안내</Link>
          <Link to="/lotto/faq">FAQ</Link>
          <Link to="/about">소개</Link>
        </nav>
        <div className="topbar-actions">
          <button
            className="theme-toggle"
            id="theme-toggle"
            type="button"
            aria-label={dark ? "화이트 모드로 전환" : "다크 모드로 전환"}
            aria-pressed={dark}
            onClick={toggleTheme}
          >
            <span className="theme-icon" aria-hidden="true">{dark ? "☀" : "☾"}</span>
          </button>
        </div>
      </header>
    );
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        {brand}
        <button
          className="menu-toggle"
          id="menu-toggle"
          type="button"
          aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={menuOpen}
          aria-controls="primary-nav"
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span /><span /><span />
        </button>
        <nav
          className={`primary-nav${menuOpen ? " is-open" : ""}`}
          id="primary-nav"
          aria-label="주요 메뉴"
        >
          <Link to="/" onClick={() => setMenuOpen(false)}>홈</Link>
          <Link to="/main" onClick={() => setMenuOpen(false)}>메인</Link>
          {variant === "utility" ? (
            <Link to="/tools" aria-current="page" onClick={() => setMenuOpen(false)}>도구 키트</Link>
          ) : (
            <Link to="/#tool-search" onClick={() => setMenuOpen(false)}>콘텐츠 검색</Link>
          )}
          <Link to="/lotto/guide" onClick={() => setMenuOpen(false)}>가이드</Link>
          <Link to="/lotto/faq" onClick={() => setMenuOpen(false)}>FAQ</Link>
          <Link to="/about" onClick={() => setMenuOpen(false)}>소개</Link>
        </nav>
        <button
          className="theme-toggle"
          id="theme-toggle"
          type="button"
          aria-label={dark ? "화이트 모드로 전환" : "다크 모드로 전환"}
          aria-pressed={dark}
          onClick={toggleTheme}
        >
          <span aria-hidden="true">{dark ? "☀" : "☾"}</span>
        </button>
      </div>
    </header>
  );
}

export default Header;
