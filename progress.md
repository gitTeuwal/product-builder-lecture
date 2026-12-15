# CH LAB 개발 진행 기록

최종 업데이트: 2026-12-14

## 1. 프로젝트 개요

- 서비스명: CH LAB
- 운영 도메인: https://chlab.dev/
- 배포 환경: Cloudflare Workers static assets
- 기존 서비스: 오늘의 로또
- 목표: 일상과 업무에 필요한 무료 온라인 유틸리티 플랫폼으로 발전
- 현재 운영 원칙: 정적 우선, 브라우저 처리, 서버/DB 최소화

## 2. Phase 0 - 기존 프로젝트 분석

완료일: 2026-12-13

- 프로젝트 디렉터리와 실제 소스 구조를 조사했습니다.
- 프레임워크, 패키지, 빌드 도구, 라우팅, 배포 설정을 확인했습니다.
- 기존 프로젝트는 정적 HTML/CSS/Vanilla JavaScript로 구성되어 있음을 확인했습니다.
- `package.json`, 프레임워크, TypeScript, 빌드 설정, Wrangler 설정이 없던 초기 상태를 기록했습니다.
- 라이브 `chlab.dev` 라우트와 기존 `.html` URL의 HTTP 상태를 조사했습니다.
- SEO 메타데이터, sitemap, robots.txt, AdSense, Analytics, 접근성, 성능, 보안 위험을 점검했습니다.
- 분석 결과를 [docs/audit.md](docs/audit.md)에 작성했습니다.

주요 결론:

- 기존 루트 페이지는 오늘의 로또 서비스였으며 `/lotto` 경로가 없었습니다.
- 기존 `.html` URL은 307 Redirect를 사용했고 영구 이동에는 301이 필요했습니다.
- Canonical과 sitemap/robots가 기존 Pages 도메인을 가리키고 있었습니다.
- Cloudflare Workers 배포는 사용자 설명과 달리 소스에서 확인되지 않았습니다.
- 광고 스크립트는 재사용 가능한 컴포넌트나 환경설정이 없었습니다.
- 자동 테스트와 CI 검증이 없었습니다.

## 3. Phase 1 - CH LAB 리브랜딩

완료일: 2026-12-14

- CH LAB SaaS 스타일 루트 페이지를 만들었습니다.
- 공통 Header/Footer와 모바일 반응형 메뉴를 구성했습니다.
- 전체 도구 검색과 카테고리 필터를 구현했습니다.
- 인기 도구, 신규 도구, 관련 가이드 영역을 구성했습니다.
- 즐겨찾기와 최근 사용 도구를 브라우저 `localStorage`에 저장하도록 구현했습니다.
- 다크 모드를 구현했습니다.
- 기존 로또 기능을 `/lotto`로 이전했습니다.
- 로또 상세 콘텐츠를 `/lotto/*` 경로로 이전했습니다.
- 기존 루트 및 상세 URL에 301 Redirect를 적용했습니다.
- `chlab.dev` 기준 Canonical, sitemap, robots.txt를 적용했습니다.
- `Ads.txt`와 AdSense 계정 메타데이터를 유지했습니다.

관련 커밋:

- `c641d77` - Rebrand to CH LAB platform

## 4. 풍부한 콘텐츠와 내비게이션

완료일: 2026-12-13

- 로또 콘텐츠 허브를 구성했습니다.
- 다음 주제별 콘텐츠를 추가했습니다.
  - 로또 확률 이해
  - 번호 선택 가이드
  - 건전한 이용 방법
  - 자주 묻는 질문
- 콘텐츠별로 이동 가능한 상단 내비게이션을 추가했습니다.
- 콘텐츠 간 내부 링크와 읽기 순서를 구성했습니다.
- sitemap에 신규 콘텐츠 URL을 반영했습니다.

관련 커밋:

- `45aba8d` - Add consistent rich lotto content library

## 5. 히어로 텍스트와 반응형 개선

완료일: 2026-12-14

- 히어로 제목의 강제 줄바꿈을 제거했습니다.
- `text-wrap: balance`와 `word-break: keep-all`을 적용했습니다.
- 화면 폭에 따라 자연스러운 줄바꿈이 되도록 제목 크기를 조정했습니다.
- 1050px 이하에서는 히어로를 세로 배치하도록 전환했습니다.
- 모바일 제목 크기와 줄간격을 조정했습니다.

관련 커밋:

- `7ff426a` - Improve responsive hero text flow

## 6. HTML 템플릿 패키지 리팩토링

완료일: 2026-12-14

- HTML 소스를 콘텐츠별 패키지로 분리했습니다.
  - `packages/content/home/pages`
  - `packages/content/main/pages`
  - `packages/content/tools/pages`
  - `packages/content/lotto/pages`
  - `packages/content/saju/pages`
  - `packages/content/info/pages`
  - `packages/content/animal/pages`
  - `packages/content/system/pages`
- 공통 Header/Footer/Layout을 템플릿 패키지로 분리했습니다.
  - `packages/templates/header.mjs`
  - `packages/templates/footer.mjs`
  - `packages/templates/layout.mjs`
- 페이지 출력 매핑과 라우팅 경로를 콘텐츠별 패키지로 관리했습니다.
  - `packages/content/<content>/pages.mjs`
  - `packages/content/pages.mjs`
  - `packages/content/routes.mjs`
- 정적 HTML 생성 빌드를 추가했습니다.
  - `scripts/build.mjs`
- 생성된 HTML과 로컬 링크 검사를 추가했습니다.
  - `scripts/check.mjs`
- 배포용 생성 파일을 `dist/`로 분리했습니다.
- `wrangler.toml`의 assets 디렉터리를 `dist`로 변경했습니다.
- 프레임워크나 외부 의존성 없이 정적 우선 구조를 유지했습니다.

추가된 명령:

- `npm run build`: HTML 생성
- `npm run check`: 빌드, 문법 검사, 생성 페이지 검사
- `npm run dev`: 로컬 Worker 개발 서버
- `npm run deploy`: 빌드 후 Cloudflare 배포

관련 커밋:

- `fdd5713` - Refactor HTML into template packages

## 7. Cloudflare Workers 및 운영 배포

### 실제 배포 구조 확인

- Cloudflare Pages 프로젝트와 기존 Worker를 확인했습니다.
- 실제 운영 Worker 이름은 `product-builder-lecture`임을 확인했습니다.
- `wrangler.toml`에 해당 Worker 이름과 static assets 설정을 적용했습니다.
- `chlab.dev`는 기존 Worker 라우팅을 통해 운영되고 있음을 확인했습니다.

### 배포 이력

- Phase 1 초기 배포 버전: `10920de7-4066-4703-b8f2-b7d0d52216a4`
- 히어로 반응형 개선 배포 버전: `09f27c83-4f63-45ab-b93a-168c1ecee025`
- 템플릿 패키지 리팩토링 배포 버전: `6ac13d16-c4ee-4e96-bba4-2577bc81d6f4`

## 8. 검증 결과

### 로컬 검증

- JavaScript 문법 검사 통과
- `git diff --check` 통과
- `npm run check` 통과
- Wrangler dry-run 통과
- 생성된 13개 HTML 페이지 검사 통과
- 로컬 링크 검사 통과
- 로컬 Worker 라우트 검사 통과

### 운영 검증

- `https://chlab.dev/`: HTTP 200
- `/lotto`: HTTP 200
- `/lotto/guide`: HTTP 200
- `/lotto/probability`: HTTP 200
- `/lotto/number-guide`: HTTP 200
- `/lotto/responsible-use`: HTTP 200
- `/lotto/faq`: HTTP 200
- `/animal-test`: HTTP 200
- `/about`, `/privacy`, `/terms`, `/contact`: HTTP 200
- `/Ads.txt`, `/robots.txt`, `/sitemap.xml`: HTTP 200
- 기존 `.html` 및 이전 상세 URL: HTTP 301
- 존재하지 않는 URL: HTTP 404
- 404 페이지 내용과 보안 헤더 확인

## 9. 문서화

- [docs/audit.md](docs/audit.md): 기존 프로젝트 분석 및 위험 검토
- [docs/architecture.md](docs/architecture.md): 정적 우선 아키텍처와 빌드 흐름
- [docs/roadmap.md](docs/roadmap.md): 단계별 개발 계획
- [docs/adr/001-static-first-workers.md](docs/adr/001-static-first-workers.md): 정적 Workers 아키텍처 결정
- [README.md](README.md): 실행, 빌드, 배포 방법

## 10. 현재 상태와 남은 과제

현재 상태:

- CH LAB 루트 페이지가 운영 중입니다.
- 기존 로또 기능은 `/lotto`에서 정상 동작합니다.
- 콘텐츠별 내비게이션과 가이드가 연결되어 있습니다.
- 공통 Header/Footer를 템플릿 패키지로 관리합니다.
- Cloudflare Worker가 `dist/` 기반으로 배포됩니다.
- 운영 라우트, 301 Redirect, 404를 검증했습니다.

남은 과제:

- 금융/직장인 계산기 공식과 출처 검증
- 개발자 도구 MVP 구현
- 계산 로직 Unit Test 추가
- 주요 페이지 E2E Test 추가
- Open Graph, JSON-LD, Breadcrumb 고도화
- Analytics 및 개인정보 보호형 이벤트 설계
- AdSense 승인 전 광고 비활성화 상태 유지
- Core Web Vitals 실사용 데이터 검증
- 자동 sitemap 생성 및 SEO 검증 고도화
