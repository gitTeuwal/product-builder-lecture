# 진행 상황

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
