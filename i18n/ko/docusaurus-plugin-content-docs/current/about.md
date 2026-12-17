---
title: 소개와 원칙
description: SCA Bench 의 중립성 원칙, 운영 방식, 라이선스입니다.
sidebar_position: 10
---

# 소개와 원칙

SCA Bench 는 SCA 도구가 실제로 배포되는 소프트웨어의 구성을 얼마나 정확히 내는지, 실제 빌드에서 도출한 정답 데이터로 재고 그 결과를 공개 리더보드로 게시합니다. 프로젝트는 GitHub 조직 [sca-bench](https://github.com/sca-bench) 에 있습니다.

## 중립성 원칙

운영자는 측정 대상 도구 중 하나인 OWASP BomLens 의 메인테이너입니다. 그래서 아래 원칙은 BomLens 를 포함한 모든 도구에 같은 규칙을 적용하고, 누구나 확인할 수 있도록 점수를 만든 원시 출력을 모두 공개합니다.

- 유료 순위가 없습니다. 등재와 제출은 무료이고, 모든 도구를 같은 규칙으로 표시합니다.
- 정답은 도구 출력이 아니라 빌드와 설치 결과로 만들고, 정답 파일마다 도출 과정과 검토 방법을 기록합니다. 모든 fixture 는 정답을 보지 않은 독립 재도출로 검증했습니다. 아직 운영자 밖의 검토자가 확인한 적은 없으며, 근거를 갖춘 이의를 받습니다.
- 운영자는 공개 fixture 와 공개된 결과를 BomLens 결함을 찾아 고치는 데 씁니다. 예를 들어 BomLens v1.15.14(2026-12)는 2026-12 회차에서 공개 fixture 7개에 처음 드러난 과탐과 미탐을 고쳤습니다. 다른 메인테이너도 같은 파일과 원시 출력을 쓸 수 있습니다. 다만 이 때문에 BomLens 가 공개 fixture 에 가장 많이 맞춰진 도구가 되므로, 회차마다 기존 fixture 평균과 그 회차에 새로 넣은 fixture 평균을 나란히 공개합니다.
- 평가 항목은 특정 도구의 기능 목록이 아니라 공개 표준(CISA SBOM 최소 요소, G7 AI SBOM 최소 요소 등)과 공개 로드맵에서 고릅니다. 메인테이너의 도구가 약한 평가 항목도 같은 회차에 넣습니다.
- 회차마다 각 도구의 공개 릴리스를 그대로 측정합니다. 결과를 보고 고친 개선분은 다음 회차에 반영하며, 회차 안에서 한 도구만 다시 재지 않습니다.
- 점수를 만든 원시 출력을 모두 실행 기록과 함께 공개합니다.
- 누구나 재현 가능한 근거로 정답이나 점수에 이의를 제기할 수 있고, 근거가 재현되면 받아들입니다.
- 벤더 제출 결과는 자체 보고로 표시하고 재현 가능 순위와 분리합니다.

## 운영 방식

벤치마크는 [sca-bench/sca-benchmark](https://github.com/sca-bench/sca-benchmark) 에서 공개적으로 관리합니다. fixture, 정답, 채점의 변경은 PR 로 하고, CI 가 커밋된 점수와 보존된 원시 출력의 재채점 결과가 같은지 확인합니다. 이의 제기와 제안은 [기여 안내](./contributing.md)의 이슈 템플릿으로 공개 이슈에서 다룹니다. 메인테이너는 그 문서의 근거 기준으로 이의를 판정하고 판정 근거를 변경과 함께 남깁니다.

## 발표 자료

- 2026년 12월 17일, OpenChain KWG Tooling & Legal 31차 모임: [슬라이드](pathname:///slides/2026-12-17-kwg/index.html), [PDF](pathname:///slides/2026-12-17-kwg/sca-bench-2026-12-17-kwg.pdf). 슬라이드의 숫자는 2026년 12월 14일에 게시한 결과입니다. 결과 제출 기간은 발표 뒤에 바뀌었으니 [도구 제출](./submit.md)을 참고해 주세요.

## 라이선스

- 벤치마크 코드: [Apache License 2.0](https://github.com/sca-bench/sca-benchmark/blob/main/LICENSE).
- 정답 데이터(`expected/`)와 채점 결과(`results/public/`): [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.ko). 다시 쓰거나 인용할 때는 "SCA Bench (sca-bench)"와 저장소 링크를 밝힙니다. 도구의 원시 출력과 개발사가 제출한 파일은 두 라이선스 어느 쪽에도 해당하지 않으며 각자의 조건을 따릅니다.
- `fixtures/` 안의 제3자 소프트웨어(BusyBox 실행 파일, 바이너리에 들어간 Go 모듈, Gradle Wrapper 등)는 벤치마크 입력으로만 쓰며 각자의 원래 라이선스를 따릅니다. 목록은 저장소의 NOTICE 에 있습니다.
- 이 웹사이트: 코드는 Apache-2.0, 문서는 CC BY 4.0 입니다. 디자인(스타일, 테마 구성 요소, 홈 화면 구성)은 [Trusted OSS](https://trustedoss.github.io) 웹사이트에서 MIT 라이선스로 가져와 고쳐 썼습니다. 자세한 내용은 사이트 저장소의 [NOTICE](https://github.com/sca-bench/sca-bench.github.io/blob/main/NOTICE)에 있습니다.
