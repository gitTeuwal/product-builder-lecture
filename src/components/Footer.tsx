import { Link } from "react-router-dom";

interface FooterProps {
  variant?: "chlab" | "lotto" | "content";
}

function Footer({ variant = "chlab" }: FooterProps) {
  if (variant === "chlab") {
    return (
      <footer className="site-footer">
        <div className="footer-grid">
          <div>
            <Link className="brand footer-brand" to="/">
              <span className="brand-mark" aria-hidden="true">CH</span>
              <span>LAB</span>
            </Link>
            <p>일상과 업무에 필요한 무료 콘텐츠를 브라우저에서 바로 이용할 수 있습니다.</p>
          </div>
          <div>
            <strong>콘텐츠</strong>
            <Link to="/main">전체 콘텐츠 보기</Link>
            <Link to="/tools">도구 키트</Link>
          </div>
          <div>
            <strong>안내</strong>
            <Link to="/lotto/probability">로또 확률 이해</Link>
            <Link to="/lotto/guide">로또 가이드</Link>
            <Link to="/lotto/faq">FAQ</Link>
          </div>
          <div>
            <strong>운영</strong>
            <Link to="/about">소개</Link>
            <Link to="/privacy">개인정보처리방침</Link>
            <Link to="/terms">이용약관</Link>
            <Link to="/contact">문의하기</Link>
          </div>
        </div>
        <p className="footer-note">CH LAB은 사용자 입력을 서버로 전송하지 않는 브라우저 기반 도구를 우선합니다.</p>
      </footer>
    );
  }

  return (
    <footer className="site-footer">
      <nav aria-label="하단 메뉴">
        <Link to="/lotto">번호 추첨</Link>
        <Link to="/lotto/guide">이용 안내</Link>
        <Link to="/about">소개</Link>
        <Link to="/privacy">개인정보처리방침</Link>
        <Link to="/terms">이용약관</Link>
        <Link to="/contact">문의하기</Link>
      </nav>
      {variant === "lotto" && <p className="footer-note">생성한 번호는 무작위 조합이며 당첨을 보장하지 않습니다.</p>}
    </footer>
  );
}

export default Footer;
