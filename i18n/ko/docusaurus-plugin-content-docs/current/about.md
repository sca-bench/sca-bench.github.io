---
title: 소개와 원칙
description: SCA Bench 의 중립성 원칙, 운영 방식, 라이선스입니다.
sidebar_position: 10
---

# 소개와 원칙

SCA Bench 는 SCA 도구가 실제로 배포되는 소프트웨어의 구성을 얼마나 정확히 내는지, 실제 빌드로 큐레이션한 정답 데이터로 재고 그 결과를 공개 리더보드로 게시합니다. 프로젝트는 GitHub 조직 [sca-bench](https://github.com/sca-bench) 에 있습니다.

## 중립성 원칙

운영자는 측정 대상 도구 중 하나인 OWASP BomLens 의 메인테이너입니다. 그래서 아래 원칙은 BomLens 를 포함한 모든 도구에 같은 규칙을 적용하고, 누구나 확인할 수 있도록 점수를 만든 원시 출력을 모두 공개합니다.

- 유료 순위가 없습니다. 등재와 제출은 무료이고, 모든 도구를 같은 규칙으로 표시합니다.
- 정답은 도구 출력이 아니라 빌드와 설치 결과로 만들고, 정답 파일마다 도출 과정을 기록합니다.
- 채점 축은 특정 도구의 기능 목록이 아니라 공개 표준(CISA SBOM 최소 요소, G7 AI SBOM 최소 요소 등)과 공개 로드맵에서 고릅니다. 메인테이너의 도구가 약한 축도 같은 회차에 넣습니다.
- 회차마다 각 도구의 공개 릴리스를 그대로 측정합니다. 결과를 보고 고친 개선분은 다음 회차에 반영하며, 회차 안에서 한 도구만 다시 재지 않습니다.
- 점수를 만든 원시 출력을 모두 실행 기록과 함께 공개합니다.
- 누구나 재현 가능한 근거로 정답이나 점수에 이의를 제기할 수 있고, 근거가 재현되면 받아들입니다.
- 벤더 제출 결과는 자체 보고로 표시하고 재현 가능 순위와 분리합니다.

## 운영 방식

벤치마크는 [sca-bench/sca-benchmark](https://github.com/sca-bench/sca-benchmark) 에서 공개적으로 관리합니다. fixture, 정답, 채점의 변경은 PR 로 하고, CI 가 커밋된 점수와 보존된 원시 출력의 재채점 결과가 같은지 확인합니다. 이의 제기와 제안은 [기여 안내](./contributing.md)의 이슈 템플릿으로 공개 이슈에서 다룹니다. 메인테이너는 그 문서의 근거 기준으로 이의를 판정하고 판정 근거를 변경과 함께 남깁니다.

## 라이선스

- 벤치마크 코드, 정답 데이터, 결과: [Apache License 2.0](https://github.com/sca-bench/sca-benchmark/blob/main/LICENSE). `fixtures/` 안의 제3자 소프트웨어(BusyBox 실행 파일, 바이너리에 들어간 Go 모듈, Gradle Wrapper 등)는 벤치마크 입력으로만 쓰며 각자의 원래 라이선스를 따릅니다. 목록은 저장소의 NOTICE 에 있습니다.
- 이 웹사이트: 코드는 Apache-2.0, 문서는 CC BY 4.0 입니다. 디자인(스타일, 테마 구성 요소, 홈 화면 구성)은 [Trusted OSS](https://trustedoss.github.io) 웹사이트에서 MIT 라이선스로 가져와 고쳐 썼습니다. 자세한 내용은 사이트 저장소의 [NOTICE](https://github.com/sca-bench/sca-bench.github.io/blob/main/NOTICE)에 있습니다.
