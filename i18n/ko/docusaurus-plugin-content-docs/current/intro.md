---
title: 소개
description: SCA Bench 가 무엇이고 무엇을 재는지, 어디서부터 보면 되는지 안내합니다.
sidebar_position: 1
slug: /
---

# 소개

SCA Bench 는 SCA(Software Composition Analysis) 도구를 위한 중립 벤치마크입니다. 검증용 프로젝트(fixture)에 도구를 실행하고, 실제 빌드 결과에서 도출한 정답 데이터(ground truth)와 대조해 점수를 매긴 뒤 공개 <LeaderboardLink>리더보드</LeaderboardLink>로 게시합니다.

벤치마크 코드, fixture, 정답 데이터, 모든 도구의 원시 출력은 [sca-bench/sca-benchmark](https://github.com/sca-bench/sca-benchmark) 에 Apache-2.0 으로 공개되어 있습니다.

## 벤치마크가 필요한 이유

같은 프로젝트를 스캔해도 SCA 도구마다 내는 컴포넌트가 다른 경우가 많습니다. 매니페스트만 읽어 선언된 의존성을 모두 내는 도구가 있고, 빌드를 해석해 실제로 링크되거나 설치되는 것만 내는 도구가 있습니다. 정답을 모르면 어느 결과가 더 정확한지 판단할 수 없고, 실제 빌드 결과를 정답으로 삼아 도구를 비교한 공개 자료는 드뭅니다.

SCA Bench 는 그 정답을 제공합니다. SBOM(Software Bill of Materials)은 배포한 소프트웨어의 취약점에 대응하려고 만들기 때문에, 정답은 배포물의 구성, 즉 정해진 빌드 타깃으로 빌드했을 때 실제로 들어가는 구성으로 정합니다.

## 평가 항목

점수는 평가 항목별로 나눠 매깁니다. 평가 항목마다 다른 변수를 고정해 점수 차이의 원인을 하나로 좁힙니다.

| 평가 항목 | 묻는 것 | 주요 지표 |
|---|---|---|
| 컴포넌트 | 빌드가 실제로 담는 것을 찾았고, 그것만 냈는가 | precision, recall, F1 |
| 라이선스 | 찾은 컴포넌트의 라이선스가 맞는가 | 일치율, 누락 수 |
| 취약점 | 적용되는 CVE 와 고칠 버전을 냈는가 | recall, precision(완전한 정답만), 대응율 |
| SBOM 품질 | CycloneDX 출력이 CISA 2026 최소 요소를 채우는가 | 항목별 충족률 |
| 도달성 | VEX 판정이 호출되는 취약점은 남기고 호출되지 않는 취약점은 거르는가 | 유지율, 거름률 |

채점 규칙은 [채점 지표](./scoring.md)에서 자세히 설명합니다.

## 현재 상태

최근 회차는 2026-12 이고, 취약점 DB 스냅샷은 2026-12-16 에 동결했습니다. fixture 54종(소스 41, 컨테이너 이미지 3, 바이너리 8, 펌웨어 2)과 오픈소스 도구 10종(syft, cdxgen, trivy, bomlens, osv-scanner, grype, dependency-check, osv-scalibr, scancode, ort)을 측정했고, 그중 12종은 취약점 정답이 완전합니다. 회차별 고정 조건은 [측정 회차](./rounds.md)에 있습니다.

## 어디서부터 볼까요

- 점수를 보려면 <LeaderboardLink>리더보드</LeaderboardLink>를 엽니다. 맨 위에 리더보드를 읽는 법이 짧게 정리되어 있습니다.
- 전체 과정을 그림으로 보려면 [한눈에 보는 벤치마크](./how-it-works.md)를 봅니다.
- 정답을 어떻게 만드는지 알고 싶다면 [방법론](./methodology.md)을 봅니다.
- 검증 대상 입력은 [Fixture](./fixtures.md)에 정리되어 있습니다.
- 도구를 올리려면 [도구 제출](./submit.md)을 봅니다.
- 정답 이의 제기나 fixture 제안은 [기여 안내](./contributing.md)를 봅니다.
