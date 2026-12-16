---
title: 내 도구 평가하기
description: 지금 쓰는 SCA 도구를 내 컴퓨터에서 채점하고 공개 도구와 비교하는 방법입니다.
sidebar_position: 6.5
---

# 내 도구 평가하기

상용이든 오픈소스든, 지금 쓰는 SCA 도구를 내 컴퓨터에서 채점해 공개 도구와 비교할 수 있습니다. 가입이나 신청이 필요 없고, 벤치마크는 결과를 외부로 보내지 않습니다.

## 준비

Git 과 [Node.js](https://nodejs.org) 20 이상이 필요합니다.

```bash
git clone --depth 1 https://github.com/sca-bench/sca-benchmark
cd sca-benchmark
npm install
```

## 명령줄로 실행하는 도구

도구의 명령을 따옴표로 묶어 적습니다. 프로젝트 폴더가 들어갈 자리에 `{src}`, 결과 파일이 들어갈 자리에 `{out}` 을 씁니다.

```bash
npm run try -- "my-tool scan {src} --format cyclonedx-json -o {out}"
```

작은 프로젝트 8개를 스캔하고 채점해 보고서까지 만듭니다. 결과를 파일로 쓰지 않고 화면에 출력하는 도구라면 `{out}` 을 빼면 됩니다.

## 웹 화면만 있는 도구

1. `npm run try` 를 실행합니다. `my-eval/inputs` 에 작은 프로젝트 8개가 폴더와 `.zip` 으로 준비됩니다.
2. 프로젝트를 도구로 스캔하고, 내보낸 결과를 `my-eval/results` 에 프로젝트 이름으로 저장합니다(예: `java-maven.json`). 하나만 해도 됩니다.
3. `npm run try` 를 다시 실행하면 채점합니다.

## 결과 파일 형식

| 형식 | 파일 | 설명 |
|---|---|---|
| CycloneDX JSON | `.json` | 컴포넌트, 라이선스, 취약점 |
| SPDX 2.x JSON | `.json` | 컴포넌트, 라이선스 |
| CSV | `.csv` | 표로만 내보내는 도구용. `purl` 열, 또는 `type`, `name`, `version` 열이 필요합니다. `license`, `cve` 열은 선택입니다 |

CSV 에서 Maven 패키지의 이름은 `group:artifact` 로 적습니다. `type` 은 `npm`, `pypi`, `maven`, `golang`, `cargo`, `composer`, `gem`, `nuget`, `conan` 중 하나입니다.

## 결과 보기

내 도구의 평균이 같은 프로젝트에서 공개 도구가 받은 점수와 나란히 나옵니다. `my-eval/report.html` 을 열면 프로젝트마다 도구가 놓친 것과, 배포물에 없는데 보고한 것을 볼 수 있습니다. 점수 계산법은 [채점](./scoring.md)에 있습니다.

프로젝트 8개로는 순위가 아니라 강점과 약점을 볼 수 있습니다. `--all` 을 붙이면 소스와 JAR 프로젝트 전부를, `--only java-maven,py-pinned` 처럼 쓰면 내 업무와 가까운 것만 평가합니다.

## 리더보드에 올리기

평가만 할 때는 아무것도 제출하지 않아도 됩니다. 제출은 도구를 개발하거나 관리하는 사람이 리더보드에 올리고 싶을 때 합니다.

| 도구 | 할 일 |
|---|---|
| 오픈소스이고 누구나 명령줄로 실행할 수 있음 | [항목 하나](./submit.md#오픈소스-도구)를 추가하는 PR 을 엽니다. 측정은 저희가 하므로 결과를 보낼 필요가 없습니다 |
| 라이선스나 계정이 필요함 | `npm run try -- --submit` 을 실행합니다. 몇 가지를 묻고 `my-eval/submission.zip` 을 만듭니다. 이 파일을 [새 이슈](https://github.com/sca-bench/sca-benchmark/issues/new?template=tool-add.md)에 첨부합니다 |

`--submit` 은 파일만 만들고 보내지 않습니다. 도구가 지원하는 입력 종류인데 결과가 없는 프로젝트는 0 점이 되므로, 먼저 `--all` 로 실행하세요. 제출한 점수와 원시 출력은 "벤더 자체 보고"로 표시해 공개합니다. 규칙은 [도구 제출](./submit.md)에 있습니다.

상용 도구를 쓰는 사용자라면 결과를 외부에 알리기 전에 계약을 확인하세요. 성능 비교 결과의 공개를 제한하는 계약이 있습니다.
