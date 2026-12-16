# CH LAB 개발 진행 기록

최종 업데이트: 2026-12-16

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

## 11. 독립 도구 화면과 콘텐츠 패키징

완료일: 2026-12-15

- 기존 `/tools` 단일 화면을 콘텐츠별 독립 화면으로 분리했습니다.
  - `/tools/ai-prompt`
  - `/tools/text-count`
  - `/tools/percent`
  - `/tools/date-diff`
  - `/tools/password`
- AI 프롬프트 제작기는 목적·말투 선택박스와 직접 입력을 모두 지원합니다.
- 모든 콘텐츠 소스와 라우팅을 콘텐츠별 패키지로 분리했습니다.
  - `packages/content/<content>/pages`
  - `packages/content/<content>/pages.mjs`
  - `packages/content/<content>/routes.mjs`
- `packages/content/pages.mjs`와 `packages/content/routes.mjs`에서 패키지를 집계합니다.
- 전체 21개 HTML 페이지 빌드와 로컬 링크 검사를 통과했습니다.

관련 커밋:

- `540f1ac` - Add separate utility screens
- `08ea561` - Package content and routes

## 12. 로또와 사주 콘텐츠 개선

완료일: 2026-12-16

- 로또 추첨은 홈 카드에서 진입하도록 구성하고 헤더의 직접 로또 링크를 제거했습니다.
- 일반 로또는 중복 없는 6개를 추첨하고 오름차순으로 표시하며, 연금복권 720+ 탭을 추가했습니다.
- 사주 풀이에 생년월일과 태어난 시를 입력하는 화면을 추가했습니다.
- 태어난 시 범위를 명리학 참고 자료 기준인 30분 단위로 수정했습니다.
- 사주 풀이 결과를 부드러운 말투로 변경했습니다.
- 사주 결과는 `년 → 월 → 일 → 총운` 순서로 세로 표시합니다.
- 사주 결과는 참고용이며 중요한 결정은 별도 확인하도록 안내합니다.

관련 커밋:

- `e3f19ed` - Add lottery type tabs
- `fb6bbc7` - Refine saju percent and main content
- `8053638` - Refine saju and date calculator results
- `95816f7` - Add vertical saju fortune results

## 13. 퍼센트·날짜 계산기 개선

완료일: 2026-12-16

- 퍼센트 계산기에 두 숫자의 비율을 계산하는 기능을 추가했습니다.
- 날짜 차이 계산기에 시작일 포함 옵션을 추가했습니다.
- 날짜 결과를 일수, 주 단위, 대략 개월·년으로 표시합니다.
- 날짜 계산기 결과를 한 문장에서 날짜 범위·일수·단위·옵션 카드로 분리해 가독성을 높였습니다.
- 네이버 날짜 계산기 참고 방식에 맞춰 시작일 포함/제외를 명확히 표시합니다.

관련 커밋:

- `fb6bbc7` - Refine saju percent and main content
- `8053638` - Refine saju and date calculator results

## 14. 만나이·띠·별자리 콘텐츠

완료일: 2026-12-16

- `/age-zodiac` 독립 콘텐츠 화면을 추가했습니다.
- 생년월일과 기준일을 입력해 다음 정보를 계산합니다.
  - 만 나이
  - 연 나이
  - 세는나이
  - 띠
  - 별자리
  - 다음 생일까지 남은 날
  - 태어난 지 며칠
- 블로그 예시인 2015-12-20, 기준일 2026-12-01의 결과를 직접 테스트했습니다.
- 홈, 메인, 도구 키트 카드와 sitemap에 신규 콘텐츠를 연결했습니다.

관련 커밋:

- `95816f7` - Add vertical saju fortune results

## 15. 메인 분류와 전체 테마 지원

완료일: 2026-12-16

- 메인 화면을 `실제로 이용할 수 있는 콘텐츠`, `소개`, `안내 콘텐츠`로 구분했습니다.
- 이후 사용자 요청에 맞춰 실제 이용 콘텐츠는 `콘텐츠`, 가이드와 FAQ는 `가이드 및 자주 묻는 질문`으로 명확히 분리했습니다.
- 홈의 도구 검색 버튼과 로또 번호 추첨 히어로 버튼을 제거했습니다.
- 동물상 테스트를 사이트 카드, 푸터, 라우팅, sitemap에서 비활성화했습니다.
- 모든 콘텐츠에 다크 모드와 라이트 모드를 적용했습니다.
- 사주와 만나이 콘텐츠에 테마 토글 로직을 추가했습니다.
- 로또와 안내 페이지의 테마 저장 키를 `chlab-theme`로 통일했습니다.
- 다크/라이트 전환과 저장 로직을 직접 테스트했습니다.

관련 커밋:

- `bcb2194` - Reorganize home content groups
- `731b669` - Unify theme support across content

## 16. 푸터 구조 개편

완료일: 2026-12-16

- 공통 푸터를 다음 구조로 개편했습니다.
  - 콘텐츠: 전체 콘텐츠 보기, 도구 키트
  - 안내: 로또 확률 이해, 로또 가이드, FAQ
  - 운영: 소개, 개인정보처리방침, 이용약관, 문의하기
- 푸터 소개 문구를 브라우저 기반 콘텐츠 서비스에 맞게 변경했습니다.
- 모든 공통 푸터 적용 페이지에 동일한 구조가 생성되는지 확인했습니다.

관련 커밋:

- `aaabe95` - Reorganize footer content links

## 17. 최신 검증 및 배포 상태

최종 확인일: 2026-12-16

- `npm run check` 통과
- 전체 21개 HTML 페이지 빌드 및 로컬 링크 검사 통과
- 로컬 Worker에서 홈, 메인, 도구, 사주, 만나이, 로또, 소개 경로 확인
- 다크/라이트 테마 전환 로직 직접 테스트 통과
- GitHub `main` 브랜치에 최신 변경 푸시 완료
- Cloudflare Worker 최신 배포 버전: `9952e23f-119d-40dd-8f77-b631b10d7ddf`
- 배포 URL: https://product-builder-lecture.xmdhkf95.workers.dev

현재 상태:

- CH LAB 홈과 메인 콘텐츠 허브가 운영 중입니다.
- AI 프롬프트, 글자수, 퍼센트, 날짜 차이, 비밀번호, 로또, 사주, 만나이·띠·별자리 콘텐츠가 독립 화면으로 제공됩니다.
- 로또 확률, 번호 선택, 건전한 이용, FAQ는 별도 가이드로 분류됩니다.
- 모든 콘텐츠는 다크 모드와 라이트 모드를 지원합니다.
- 공통 푸터는 콘텐츠, 안내, 운영으로 분류됩니다.

## 18. 즐겨찾기 메뉴와 로또 번호 표시

완료일: 2026-12-16

- 일반 로또 번호 6개를 크기 순서대로 표시하고, 추첨 기록도 동일한 순서를 유지합니다.
- 홈 화면의 즐겨찾기 목록을 상단 내비게이션의 펼침 메뉴로 이동했습니다.
- 메뉴에서 즐겨찾기 콘텐츠명을 선택하면 해당 콘텐츠 페이지로 이동합니다.
- 최근 사용 도구 목록은 홈 화면에 유지합니다.
- `npm run check`와 `app.js`, `lotto.js` 구문 검사를 통과했습니다.
- 브라우저에서 모바일 즐겨찾기 메뉴, 콘텐츠 이동, 로또 번호 오름차순 표시를 확인했습니다.
- GitHub `main` 브랜치에 커밋 `73689dd`를 푸시하고 Cloudflare Worker에 배포했습니다.
- 배포된 홈 및 로또 페이지 응답과 번호 안내 문구를 확인했습니다.
