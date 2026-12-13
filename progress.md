# 진행 상황

## 2026-12-13 - CH LAB Phase 1

- CH LAB 루트 페이지와 SaaS 스타일 시각 시스템을 추가했습니다.
- 전체 도구 검색, 카테고리 필터, 즐겨찾기, 최근 사용 도구를 구현했습니다.
- 기존 로또 기능을 `/lotto`로 이전했습니다.
- 기존 로또 상세 콘텐츠를 `/lotto/*` 경로로 이전했습니다.
- Cloudflare Workers 정적 Assets 라우터와 301 Redirect 맵을 추가했습니다.
- `chlab.dev` 기준 canonical, robots, sitemap을 적용했습니다.
- `docs/audit.md`, `docs/architecture.md`, `docs/roadmap.md`, ADR을 작성했습니다.
- HTML 콘텐츠를 `packages/content/pages`로 분리하고 Header/Footer를 `packages/templates`로 패키지화했습니다.
- `scripts/build.mjs`로 공통 레이아웃을 주입해 `dist/` 정적 페이지를 생성하도록 리팩토링했습니다.
- `npm run build`, `npm run check`, `npm run dev`, `npm run deploy` 스크립트를 추가했습니다.
- 로컬 Worker 라우트, 301 Redirect, 404, JavaScript 문법, 로컬 링크 검사를 통과했습니다.
- 사용자 승인 후 `product-builder-lecture` Worker에 실제 운영 배포했습니다.
- `chlab.dev` 공개 경로와 기존 URL 301 Redirect를 실서비스에서 검증했습니다.
- 배포 버전: `10920de7-4066-4703-b8f2-b7d0d52216a4`

## 현재 상태

- 강아지상·고양이상 테스트 페이지를 만들고 GitHub Pages에 배포했습니다.
- 홈페이지에서 테스트 페이지로 이동할 수 있습니다.
- 배포된 사이트: [동물상 테스트](https://gitteuwal.github.io/product-builder-lecture/animal-test.html)

## 구현 내용

- 기존 `index.html` 로또 번호 추첨 페이지에 동물상 테스트 링크 버튼을 추가했습니다.
- `animal-test.html`에 독립적인 테스트 페이지를 만들었습니다.
- Teachable Machine 모델을 TensorFlow.js로 불러와 사진 업로드 또는 웹캠 화면을 분석합니다.
- 예측된 동물상과 클래스별 확률을 표시합니다.
- 카메라 권한 및 모델 로딩 오류를 사용자에게 안내합니다.
- 선택한 사진은 브라우저에서 처리하며 서버로 전송하지 않습니다.

## 참고 사이트 및 주소

- Teachable Machine 학습 모델: https://teachablemachine.withgoogle.com/models/d-tDOFFA1/
- Teachable Machine Image 라이브러리 문서: https://github.com/googlecreativelab/teachablemachine-community/tree/master/libraries/image
- TensorFlow.js CDN: https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@latest/dist/tf.min.js
- Teachable Machine Image 라이브러리 CDN: https://cdn.jsdelivr.net/npm/@teachablemachine/image@latest/dist/teachablemachine-image.min.js
- GitHub 저장소: https://github.com/gitTeuwal/product-builder-lecture
- GitHub Pages 홈페이지: https://gitteuwal.github.io/product-builder-lecture/
- 동물상 테스트 페이지: https://gitteuwal.github.io/product-builder-lecture/animal-test.html
- 배포 워크플로 실행 기록: https://github.com/gitTeuwal/product-builder-lecture/actions/runs/48260838218

## 검증 및 배포

- 인라인 JavaScript 문법 검사 통과
- `git diff --check` 통과
- GitHub Actions 배포 워크플로 성공
- 배포된 테스트 페이지 HTTP 200 응답 확인
- 애플리케이션 변경 커밋: `c46673e` (`Add animal face test page`)
