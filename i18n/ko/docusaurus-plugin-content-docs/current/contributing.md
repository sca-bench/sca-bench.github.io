---
title: 기여 안내
description: fixture 제안, 정답 이의 제기, 벤치마크 코드 변경 방법을 안내합니다.
sidebar_position: 8
---

# 기여 안내

기여는 [sca-bench/sca-benchmark](https://github.com/sca-bench/sca-benchmark) 에서 받습니다. 가장 흔한 세 경우를 위한 이슈 템플릿(도구 등재 요청, fixture 제안, 정답 이의 제기)이 있습니다.

## 도구 추가

[도구 제출](./submit.md)을 봅니다. CycloneDX 를 내는 도구는 항목 하나로 등재됩니다.

## fixture 제안

fixture 제안을 환영합니다. 특히 도구가 갈릴 만한 입력이 좋습니다. fixture 는 `fixtures/<이름>/` 에 두고 정답은 `expected/<이름>.json` 에 씁니다. lockfile 을 넣을지는 겨냥하는 평가 항목에 따라 정합니다([방법론](./methodology.md) 참고). 새 fixture 에는 다음이 필요합니다.

- 정답의 `purpose`, `lockfile`, `derivation`, `review` 필드.
- 고정 컨테이너에서 사본을 빌드하거나 설치해 배포물 구성을 내는 도출 스크립트(`truth/<fixture>/derive.sh`).
- 정답 작성자와 분리된 검토.

## 정답 이의 제기

정답이 틀렸다고 생각하면 이슈 템플릿 "정답 이의 제기"로 근거와 함께 제기합니다.

- 판정 기준: 정답은 실제 빌드 결과(배포물 구성)이고, 취약점은 `dbSnapshot` 날짜 시점으로 판단합니다. 다시 실행할 수 있는 빌드 로그, 배포판 보안 추적기, NVD 나 OSV 레코드, 파일 헤더 원문처럼 재현 가능한 근거만 인정합니다. 정답 파일마다 기록된 도출 절차가 검증의 출발점입니다.
- 판정 주체: 벤치마크 메인테이너입니다. 벤더도 같은 절차와 같은 기준을 따릅니다.
- 받아들이면 정답을 고쳐 다시 채점하고, 변경 근거를 파일의 notes 와 PR 에 남깁니다. 기각하면 근거와 함께 이슈에 답합니다.

## 코드나 정답 변경

PR 을 열기 전에 타입 검사와 테스트를 실행합니다. CI 도 같은 검사를 합니다.

```bash
npm ci
npm run check
```

채점 로직(`core/`)이나 정답(`expected/`)을 바꾸는 PR 은 같은 PR 에서 커밋된 점수를 다시 만들어야 합니다. `npm run score` 가 보존된 원시 출력을 다시 채점해 `results/public/` 에 씁니다. CI 가 원시 출력을 다시 채점해 커밋된 점수와 다르면 실패하므로, 재생성을 빠뜨리면 드러납니다.

## 이 웹사이트

사이트 소스는 [sca-bench/sca-bench.github.io](https://github.com/sca-bench/sca-bench.github.io) 에 있습니다. 영어 문서는 `docs/`, 한국어 문서는 `i18n/ko/` 에 있고, 각 문서 아래에 편집 링크가 있습니다.
