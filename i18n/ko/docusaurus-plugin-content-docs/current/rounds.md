---
title: 측정 회차
description: 측정 회차별 고정 조건과 바뀐 점을 정리합니다.
sidebar_position: 6
---

# 측정 회차

측정은 회차 단위로 합니다. 한 회차 안에서는 다음 세 가지를 고정해 모든 도구를 같은 조건에서 채점합니다.

- 도구 버전: `tools.lock` 에 고정합니다.
- 취약점 DB: 모든 취약점 도구의 DB 를 같은 날 동결합니다(`dbSnapshot` 날짜).
- 정답 데이터: 측정 전에 `truth-check` 로 다시 확인합니다.

## 공식 측정 환경

2026-12 재측정부터 공식 측정은 벤치마크 저장소의 `measure` 워크플로로 표준 GitHub 러너(`ubuntu-latest`, `linux/amd64`)에서 합니다. 도구마다 별도 작업으로 실행하고, 도구 버전 말고도 결과에 영향을 주는 JDK, Android SDK 이미지, Python 과 Go 버전, 측정 전에 미리 받아 두는 의존성 캐시를 워크플로에 고정합니다. 같은 회차를 다시 실행하면 같은 점수가 나옵니다. 그 이전 회차는 운영자의 노트북에서 측정했습니다. 회차 단계는 [한눈에 보는 벤치마크](./how-it-works.md#회차-절차)에 그림으로 있습니다.

## 실행 기록

<LeaderboardLink>리더보드</LeaderboardLink>는 최근 회차를 보여 줍니다. 실행 기록(`results/public/run-info.json`)에 실행 일자, DB 스냅샷, 고정 도구 버전이 있고, 각 결과에는 실제로 실행된 버전이 남습니다.

## 게시된 회차

| 회차 | DB 스냅샷 | fixture | 버전 선정 규칙 |
|---|---|---|---|
| 2026-12 | 2026-12-16 | 54 | 스냅샷 날짜 기준 최신 정식 릴리스 |
| 2026-11 | 2026-11-14 | 38 | 스냅샷 날짜 기준 최신 정식 릴리스 |
| 2026-10 | 2026-10-14 | 31 | 2026-10-15 기준 최신 정식 릴리스(이전 회차의 14일 규칙에 대한 예외) |

### 도구 버전

| 도구 | 2026-10 | 2026-11 | 2026-12 |
|---|---|---|---|
| syft | 1.54.1 | 1.57.1 | 1.57.2 |
| grype | 0.120.1 | 0.121.3 | 0.122.1 |
| trivy | 0.76.0 | 0.76.2 | 0.77.0 |
| osv-scanner | 2.7.0 | 2.7.1 | 2.7.1 |
| osv-scalibr | 0.5.3 | 0.5.3 | 0.5.4 |
| cdxgen | 13.4.0 | 13.7.0 | 13.10.0 |
| ort | 96.0.0 | 99.0.0 | 101.0.0 |
| dependency-check | 13.0.0 | 13.0.0 | 13.1.0 |
| bomlens | 1.13.4 | 1.15.0 | 1.15.16 |
| scancode | 32.5.0 | 32.5.0 | 33.0.0 |

## 회차별 기록

### 2026-12

운영자의 노트북에서 측정해 2026-12-14 에 게시한 결과를 이 결과로 대신합니다. 2026-12-17 에 검토 기간 없이 게시했으며, 도구 메인테이너와 외부 검토자가 확인한 결과는 아닙니다. 틀린 정답을 찾으면 [이슈](https://github.com/sca-bench/sca-benchmark/issues/new/choose)로 알려 주세요.

- 처음으로 표준 GitHub 러너에서 측정했습니다([실행 49776238302](https://github.com/sca-bench/sca-benchmark/actions/runs/49776238302)). 취약점 DB 5종을 모두 2026-12-16 에 동결했습니다.
- 새 fixture 는 9종입니다. 실제 애플리케이션 4종(bat, BookStack, Caddy, Saleor), uber JAR 4종, 다른 라이브러리를 내장한 의존성을 쓰는 Maven 프로젝트 1종입니다.
- 정답 변경: npm-vuln-transitive 에 2026-12-15 에 공개된 CVE-2026-137201 을 더했고, go-midsize 에서 실행 파일에 코드가 남지 않는 모듈 4개를 뺐습니다.
- grype 는 취약점이 있는 패키지만 출력하므로 컴포넌트를 더는 채점하지 않습니다.
- 두 결과에 모두 있는 463칸 가운데 35칸에서 주요 지표가 달라졌습니다. 2026-12-14 결과에는 cdxgen, ORT, syft, osv-scalibr 의 fixture 6종과 dependency-check 의 2종도 빠져 있었습니다. 칸별 값과 원인은 [결과 요약](https://github.com/sca-bench/sca-benchmark/blob/main/reports/SUMMARY.md)에 있습니다.
- 첫 실행은 파일을 옮기는 스크립트가 일부 fixture 의 실행 권한을 빠뜨려 쓰지 않았습니다. 채택한 실행에서는 ORT 와 dependency-check 가 Maven, Gradle fixture 에 빈 결과를 내, 같은 커밋과 DB 로 두 작업만 다시 실행했습니다.
- 2026-12 의 첫 측정부터 모든 공개 fixture 가 목적, lockfile 상태, 도출 방법, 검토 기록을 갖췄고, 스캔 대상 자신은 채점하지 않으며, 라이선스 누락 수를 따로 보여 줍니다(`licenseMissing`).
- 소스 fixture 의 컴포넌트 F1 평균은 기존 30종에서 BomLens 0.99, trivy 0.53 이고, 새로 넣은 5종에서는 BomLens 0.78, trivy 0.85 입니다. 나머지 도구는 결과 요약에 있습니다.
- cve-bin-tool 은 어댑터를 만들었지만 NVD 에서 취약점 DB 를 만들지 못해 측정하지 않았습니다.

정정: 2026-10, 2026-11 회차와 2026-12-14 결과에서 trivy 의 go-reach-called-bin 점수(호출 취약점 유지 0)는 틀렸습니다. Go 바이너리를 읽는 `rootfs` 대신 `fs` 대상으로 trivy 를 실행한 벤치마크의 오류이며, trivy 의 결함이 아닙니다. 바로잡은 점수는 1.00 입니다.

2026-12-18 정정([#31](https://github.com/sca-bench/sca-benchmark/pull/31)): 도구 10종 전체에서 벤치마크 쪽 오류를 점검해 18칸을 바로잡았습니다. 도구의 한계와 권장 설정 프로필에 속하는 설정은 그대로 두었습니다.

- 채점(보존된 원시 출력으로 재채점): purl 명세가 Go 모듈 이름을 소문자로 쓰게 하므로 대소문자를 가리지 않고 비교합니다(app-caddy 컴포넌트 재현율이 bomlens, cdxgen, dependency-check, ORT, OSV-SCALIBR, trivy 에서 0.948 에서 1). osv-scanner 의 OS 패키지는 설치된 패키지 이름으로 셉니다(container-image 0.48 에서 1, image-debian-backport 0.67 에서 1). app-bat 정답에 별칭 RUSTSEC-2026-0486 을 더했습니다(osv-scanner 취약점 재현율 0 에서 1). cdxgen 의 모델 형식 이름을 인식합니다(aibom 형식 정확도 0.5 에서 1).
- 실행(같은 DB 로 재측정, [실행 50301530225](https://github.com/sca-bench/sca-benchmark/actions/runs/50301530225)): trivy 에 일부 fixture 에만 있던 Go 모듈 캐시를 주지 않아, 라이선스 일치율이 go-mod, go-midsize, go-vuln-subpackage 에서 1 에서 0, app-caddy 에서 0.032 에서 0 이 됐습니다. dependency-check 는 `cargo-audit`, `pnpm` 이 없어 조용히 실패하던 Cargo Audit, PNPM Audit 를 끕니다. 점수는 바뀌지 않았습니다.
- 바꾸지 않은 것: gradle-wrapper-legacy 에서 ORT 와 cdxgen 은 여전히 0 입니다. 이 fixture 는 도구가 Gradle wrapper 에 맞는 JDK 를 고르는지 재기 때문입니다.

2026-12-20 정정([#33](https://github.com/sca-bench/sca-benchmark/pull/33)): 도구가 스캔한 프로젝트 자신을 어떤 purl 타입으로 내든 채점에서 뺍니다. ORT 는 프로젝트를 pkg:gradle, pkg:pnpm, pkg:gomod 로 내서 정답의 프로젝트 항목과 맞지 않았고 과탐으로 세어졌습니다. ORT 8칸, OSV-SCALIBR 3칸, syft 1칸의 precision 이 바뀝니다(예: ORT 의 pnpm-workspace 0.5 에서 0.75, go-vuln-subpackage 0.833 에서 1). 도구 설정 문서에 ORT 의 실행 방식(analyzer 와 CycloneDX 리포터만, 저장소 설정 없음)도 적었습니다.

2026-12-20 변경([#34](https://github.com/sca-bench/sca-benchmark/pull/34), [#35](https://github.com/sca-bench/sca-benchmark/pull/35)): 카테고리 표에서 종합 열을 없앴습니다. 도구마다 값이 있는 열의 수가 달라 열 평균을 도구끼리 비교할 수 없기 때문이며, 순위는 열마다 따로 봅니다([채점](./scoring.md) 참고). 라이선스 규칙은 `AND` 와 `OR` 를 구분하고 AGPL 을 GPL 과 나눕니다. 재채점에서 바뀐 점수는 없습니다. 도달성 평가 항목의 대상 도구를 설명하는 문구를 fixture 의 `tools` 목록에 맞췄으며, 점수는 바뀌지 않았습니다.

2026-12-27 변경([#36](https://github.com/sca-bench/sca-benchmark/pull/36)): 바뀐 점수는 없습니다. [도구별 결과](https://sca-bench.github.io/leaderboard/ko/tools.html) 페이지에서 도구마다 결과, 원시 출력, 정답을 한곳에서 볼 수 있습니다. 결과 요약의 낡은 수치와 위의 같은 수치를 바로잡았습니다. `scores.json` 의 9행은 도구 버전이 틀리거나 빠져 있어 고쳤습니다.

2026-12-27 릴리스([#37](https://github.com/sca-bench/sca-benchmark/pull/37)): 이 회차의 결과, 원시 출력, 정답과 재배포할 수 있는 취약점 DB 파일을 [round-2026-12](https://github.com/sca-bench/sca-benchmark/releases/tag/round-2026-12) 릴리스로 게시했습니다. 바뀐 점수는 없습니다. 리더보드 요약 카드는 4위 안의 동점 도구를 모두 보여 줍니다.

### 2026-11

- 버전 선정 규칙을 스냅샷 날짜 기준 최신 정식 릴리스로 바꿨습니다.
- grype DB 는 2026-11-13, trivy DB 는 2026-11-14 에 빌드된 것입니다. dependency-check 는 같은 날의 NVD 데이터를 썼습니다.
- npm-vuln-pinned 는 권고의 영향 범위가 좁아져 CVE 1건을 뺐고, image-debian-backport 는 4건을 보탰습니다.
- 새 fixture go-vuln-subpackage 의 정답은 이 스냅샷으로 만들었습니다.

### 2026-10

- 첫 공개 회차입니다. 이 회차부터 도구 버전을 `tools.lock` 에 고정했습니다.
- grype 와 trivy DB 는 2026-10-13 에 빌드된 것입니다. dependency-check 는 NVD API 키가 없어 2026-06-28 에 마지막으로 갱신한 데이터를 다시 썼고, 다른 도구보다 DB 시점이 약 3개월 반 이릅니다.
- image-debian-backport 에 Debian 보안 추적기로 확인한 CVE 23건을 보탰습니다.

공개 전에 절차를 갖추려고 두 번(2026-06-30, 2026-07-03) 스냅샷을 동결했습니다. 그때의 결과는 리더보드에 싣지 않았습니다.

## 스냅샷 갱신 절차

1. 모든 취약점 DB 를 새 디렉터리에 동결합니다. 이전 스냅샷은 재채점용으로 남깁니다.
2. 취약점 정답이 완전한 fixture 를 새 스냅샷으로 다시 확인합니다. 새로 나온 CVE 는 NVD, OSV, 배포판 추적기로 확인해 실제로 적용되면 정답에 보태고, `dbSnapshot` 을 새 날짜로 올립니다.
3. 취약점 평가 항목을 다시 측정합니다.
4. 회차를 기록합니다.

회차가 끝나면 fixture 감사표를 다시 만듭니다. 이 표는 fixture 마다 수용 기준을 충족하는지와 도구 간 점수 분포를 보여 줍니다. 모든 도구의 점수가 같은 fixture 는 기준선 확인용으로 표시하고 다음 회차에 유지할지 정합니다.
