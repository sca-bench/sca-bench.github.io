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

여러 도구를 비교하려면 `--dir eval-a` 처럼 도구마다 다른 폴더를 지정하세요.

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

프로젝트 8개로는 순위가 아니라 강점과 약점을 볼 수 있습니다. `--all` 을 붙이면 이번 회차에 측정한 소스와 JAR 프로젝트 전부를, `--only java-maven,py-pinned` 처럼 쓰면 내 업무와 가까운 것만 평가합니다.

JAR 파일을 스캔하는 명령이 다른 도구라면 `--jar` 로 따로 적습니다.

```bash
npm run try -- "my-tool fs {src} -o {out}" --all --jar "my-tool jar {src} -o {out}"
```

## 리더보드에 올리기

평가만 할 때는 아무것도 제출하지 않아도 됩니다. 오픈소스 도구의 등재는 누구나 요청할 수 있습니다. 라이선스나 계정이 필요한 도구의 결과는 개발사나 개발사의 허락을 받은 사람만 제출할 수 있습니다.

| 도구 | 할 일 |
|---|---|
| 오픈소스이고 누구나 명령줄로 실행할 수 있음 | [항목 하나](./submit.md#오픈소스-도구)를 추가하는 PR 을 엽니다. 측정은 저희가 하므로 결과를 보낼 필요가 없습니다 |
| 라이선스나 계정이 필요함 | `--all` 로 평가한 뒤 `npm run try -- --submit` 을 실행합니다. 몇 가지를 묻고, 파일을 검사해 `my-eval/submission.zip` 을 만듭니다. 이 파일을 [새 이슈](https://github.com/sca-bench/sca-benchmark/issues/new?template=tool-add.md)에 첨부합니다 |

`--submit` 은 파일만 만들고 보내지 않습니다. 도구가 지원하는 입력 종류인데 결과가 없는 프로젝트는 0 점이 되므로 먼저 `--all` 로 실행해야 합니다. 제출에는 CycloneDX 나 SPDX 파일이 필요하며 CSV 는 쓸 수 없습니다. 제출한 점수와 원시 출력은 "벤더 자체 보고"로 표시해 공개합니다. 규칙은 [도구 제출](./submit.md)에 있습니다.

2026년 12월 17일에 게시한 2026-12 회차의 제출은 다음 회차 측정을 시작하기 전까지 받습니다. 12월 17일 전에 벤치마크를 내려받았다면 프로젝트 구성과 취약점 DB 날짜가 바뀌었으므로, 새로 받아 도구를 다시 실행해 주세요.

상용 도구를 쓰는 사용자라면 결과를 외부에 알리기 전에 계약을 확인하세요. 성능 비교 결과의 공개를 제한하는 계약이 있습니다.
