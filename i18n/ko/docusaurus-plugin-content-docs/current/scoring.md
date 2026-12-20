---
title: 채점 지표
description: 평가 항목별 채점 규칙과 리더보드의 집계 방식을 설명합니다.
sidebar_position: 3
---

# 채점 지표

도구 출력은 먼저 정규화합니다. 패키지 URL(purl)과 그 타입 별칭, 라이선스 식별자와 별칭, 취약점 식별자를 맞춘 뒤 fixture 의 정답과 평가 항목별로 대조합니다.

## 컴포넌트 {#components}

- precision: 도구가 낸 컴포넌트 중 정답에 있는 비율.
- recall: 정답 컴포넌트 중 도구가 낸 비율.
- F1: 두 값의 조화 평균.

precision 은 정답이 전체 구성을 담은 fixture(`componentsComplete`)에서만 채점합니다. `scope: excluded` 로 표시된 컴포넌트는 대조 전에 빼고, 스캔 대상 자신은 세지 않습니다.

CycloneDX 명세에서 `scope: optional` 은 런타임에 필요 없는 구성요소라는 뜻입니다. 실제로 배포물에 들어가는 컴포넌트에 이 표시가 붙으면, optional 을 거르는 소비자(라이선스 고지, 취약점 게이트)가 실제 의존성을 놓칩니다. 검출은 인정하되, 찾은 컴포넌트 중 이런 경우의 수를 `scopeMislabeled` 로 따로 보여 줍니다.

## 라이선스 {#licenses}

- 일치율: 도구가 찾은 정답 컴포넌트 중 라이선스가 맞는 비율입니다. 찾지 못한 컴포넌트는 컴포넌트 평가 항목에서 이미 감점되므로 다시 세지 않습니다.
- 라이선스는 패밀리 단위로 대조합니다. "BSD License" 같은 분류 표기를 낸 도구도 `BSD-3-Clause` 와 일치로 인정합니다. GPL 과 LGPL 은 2 와 3 이 법적으로 다르므로 버전까지 봅니다. `OR` 식은 한 항만 맞으면 되고, 그 밖에는 모든 항이 있어야 합니다.
- 라이선스를 내지 않은 경우도 오답으로 셉니다. SBOM 을 받아 라이선스 의무를 판단하는 사람에게는 빈 칸도 틀린 칸처럼 다시 확인해야 할 대상이기 때문입니다. 원인과 대응이 다르므로 누락 수는 따로 보여 줍니다(`licenseMissing`).
- 파일 단위 라이선스 fixture 는 예외입니다. 컴포넌트 평가 항목이 없고 라이선스를 찾는 것 자체가 측정 대상이므로, 찾지 못한 라이선스도 오답으로 셉니다.

## 취약점 {#vulnerabilities}

- recall: 정답 CVE 중 도구가 보고한 비율.
- precision: 정답이 완전할 때(`vulnComplete`), 즉 고정한 버전에 적용되는 CVE 를 모두 담았을 때만 채점합니다. 정답이 불완전하면 실제 CVE 가 과탐으로 잡혀 precision 이 의미를 잃습니다.
- 식별자 별칭: CVE 대신 GHSA 나 자체 식별자로 보고하는 도구가 있습니다. 정답의 CVE 마다 큐레이션한 별칭을 두고, 별칭이 일치하면 맞힌 것으로 인정합니다. 별칭으로 이어지지 않는 식별자는 과탐으로 남습니다. 도구가 직접 주는 별칭(grype 의 related vulnerabilities, osv-scanner 의 aliases)을 먼저 씁니다.
- 대응율: 고칠 버전이 있는 정답 CVE 중 도구가 고칠 버전을 제시한 비율입니다. 고칠 버전이 없는 CVE 는 분모에서 빼서, 배포판 백포트처럼 미해결 항목이 섞인 정답에서도 대응율의 상한이 왜곡되지 않게 합니다.

취약점 매칭을 하지 않는 SBOM 생성 도구는 이 평가 항목에서 채점하지 않습니다.

## SBOM 품질 {#sbom-quality}

도구가 낸 CycloneDX 가 CISA "2026 Minimum Elements for a Software Bill of Materials"(문서 버전 2.1, 2026-07-29)의 데이터 필드를 얼마나 채우는지 잽니다. 정답과 대조하지 않는 검사라서 정답 대조 평가 항목과 분리해 별도 표로 보여 줍니다. 보존된 원시 출력에서 계산합니다.

| CISA 필드 | CycloneDX 1.6 위치 |
|---|---|
| Author | `metadata.authors` |
| Author Signature | `signature` |
| Data Format Name, Version | `bomFormat`, `specVersion` |
| Generation Context | `metadata.lifecycles` |
| Timestamp | `metadata.timestamp` |
| Tool Name, Tool Version | `metadata.tools` |
| SBOM Version | `version`, `serialNumber` |
| Producer | `components[].supplier` 또는 `manufacturer` |
| Hash Value, Algorithm | `components[].hashes[]` |
| Identifiers | `purl`, `cpe`, `swid`, `omniborId`, `swhid`(purl 문법 포함) |
| License | `components[].licenses` |
| Name, Version | `components[].name`, `version` |
| Dependency Relationship | `dependencies[]` |

CISA 문서에는 형식별 대응표가 없어 위 대응은 벤치마크가 정했습니다. 루트 구성요소와 파일 항목은 뺍니다. SBOM 품질 표의 종합은 이 16개 항목의 평균입니다. 값을 채웠는지만 보고 값이 맞는지는 보지 않습니다. 값의 정확도는 다른 평가 항목이 잽니다.

## 도달성 {#reachability}

취약한 버전이 들어 있어도 영향 함수가 호출되지 않거나 그 패키지가 링크되지 않으면 실제 위험은 없습니다. VEX 는 이런 경우를 `not_affected` 로 표시합니다. 이 평가 항목은 도구가 그 판정을 맞게 내는지 봅니다.

- 정답은 취약점마다 `affected` 나 `not_affected` 를 둡니다. 근거는 빌드 결과(`go list -deps` 로 링크 패키지, `go tool nm` 으로 심볼 표)와 OSV 레코드의 영향 함수 목록입니다.
- 호출 취약점 유지: `affected` 정답 중 도구가 남긴 비율입니다. 100% 미만이면 실제 위험을 숨긴 것이므로 이 값을 먼저 봅니다.
- 미호출 취약점 거름: `not_affected` 정답 중 도구가 거른 비율입니다. 도구가 그 패키지를 실제로 찾았을 때만 인정하므로, 패키지를 못 본 도구가 보고하지 않았다는 이유로 점수를 얻지 않습니다.
- 범위: 호출 분석을 하는 도구들이 모두 지원하는 Go 만 다룹니다.

## AI 모델 파일

`aibom-model-files` fixture 는 G7 "Software Bill of Materials for AI: Minimum Elements"(2026-05)의 모델 항목과 보안 속성 항목에 대응합니다. 모델 검출, 형식 식별, 위험 직렬화(로드하면 코드가 실행되는 파일) 탐지, 위험 표시의 정밀도를 잽니다.

## 점수 집계와 순위

카테고리 표의 평가 항목 열은 그 항목을 재는 fixture 의 평균입니다. 2026-12-20 부터 리더보드에는 이 열들을 다시 평균한 종합 점수가 없습니다. 그 전의 카테고리 종합은 도구에 값이 있는 평가 항목 평균을 같은 가중치로 평균한 값이었습니다. 도구마다 값이 있는 열이 달라(생성 도구에는 취약점 열이 없고, 취약점 매칭 도구에는 라이선스 열이 없습니다) 종합이 서로 다른 항목의 평균이 되었고, 도구끼리 비교할 수 없어 없앴습니다. 또 도달성과 AI 모델 파일은 성질이 다른 열을 평균하게 되고, 열이 하나인 카테고리는 종합이 그 열과 같습니다. 표는 첫 열(의존성 카테고리는 컴포넌트)로 정렬하며, 순위는 열마다 따로 봅니다. [SBOM 품질](#sbom-quality) 표의 종합은 남아 있습니다. 16개 필드 항목의 평균이며 정답과 대조한 점수가 아닙니다.

그 fixture 가 재지 않는 칸은 분모에서 빠집니다. 재야 하는데 결과가 없는 칸은 0 으로 분모에 들어가므로, 도구가 못 하는 일이 평균에서 가려지지 않습니다.

## 숫자 읽는 법

- 퍼센트는 분모와 함께 읽습니다. 3개 중 2개와 30개 중 20개는 둘 다 67% 이지만 무게가 다릅니다. fixture 표에는 분수를 함께 적습니다.
- 도구가 아무것도 내지 않으면 precision 을 100% 가 아니라 N/A 로 표시합니다.
- 두 도구의 점수가 같으면 독립적인 결과로 보기 전에 엔진 출처를 확인합니다([엔진을 공유하는 도구](./methodology.md#shared-engines) 참고).
- 대응율이 0 이어도 도구가 고칠 버전을 모르는 것이 아닐 수 있습니다. 출력 형식이나 파서 때문에 수집되지 않았을 수 있습니다.
