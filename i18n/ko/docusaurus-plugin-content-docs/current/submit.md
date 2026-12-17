---
title: 도구 제출
description: 오픈소스 도구를 공개 리더보드에 올리는 방법과 자체 보고 결과를 제출하는 방법입니다.
sidebar_position: 7
---

# 도구 제출

경로는 두 가지입니다. 누구나 다시 실행할 수 있는 오픈소스 도구는 공개 재현 트랙에 등재하고, 공개적으로 다시 실행하기 어려운 도구는 자체 보고 결과를 제출합니다.

## 오픈소스 도구

도구가 CycloneDX JSON 을 낸다면 코드가 필요 없습니다. [sca-bench/sca-benchmark](https://github.com/sca-bench/sca-benchmark) 의 `adapters/community-tools.json` 에 항목 하나를 추가해 PR 을 보내면 됩니다. PR 이 어렵다면 이슈 템플릿 "도구 등재 요청"에 같은 내용을 적어도 됩니다.

```json
{
  "tool": "example-sca",
  "kinds": ["source"],
  "produces": ["component", "license"],
  "install": "curl -sSfL https://example.com/install.sh | sh",
  "cmd": "example-sca scan {src} -o {out} --format cyclonedx-json",
  "output": "file"
}
```

| 필드 | 뜻 |
|---|---|
| `tool` | 도구 이름(소문자, `[a-z0-9._-]`). 리더보드 표기와 원시 출력 파일 이름에 씁니다 |
| `kinds` | 지원하는 입력 종류: `source`, `image`, `binary`, `firmware`, `sbom` |
| `produces` | 평가 항목(생략하면 `component`, `license`). SBOM 생성 도구는 취약점 평가 항목에서 채점하지 않습니다 |
| `install` | 설치 명령. PR 미리보기 CI 가 Ubuntu 러너에 설치할 때만 씁니다 |
| `cmd` | 실행 명령. 첫 토큰이 실행 파일이고, `{src}` 는 스캔 대상 경로, `{out}` 은 출력 파일 경로입니다 |
| `cmdByKind` | (선택) 입력 종류별 명령. 없으면 `cmd` 를 씁니다 |
| `output` | `stdout`(기본) 또는 `file`(`{out}` 에 CycloneDX 를 쓰는 도구) |

진행 순서는 다음과 같습니다.

1. 항목을 추가한 PR 을 엽니다.
2. CI 가 도구를 설치해 모든 fixture 에 실행하고, 점수를 잡 요약에 표로 보여 줍니다. 이 값은 참고치이며 취약점 평가 항목에는 동결 DB 가 적용되지 않습니다.
3. 병합되면 운영자가 다음 공식 실행에 도구를 포함하고, 재현 가능 등급으로 리더보드에 올라갑니다.

CycloneDX 를 내지 않거나 특별한 빌드 준비가 필요한 도구는 전용 어댑터가 필요합니다. `adapters/<도구>.ts` 에 `Adapter` 를 구현하고 `runner/registry.ts` 에 등록합니다.

## 자체 보고 결과

라이선스나 계정 조건 때문에 외부에서 다시 실행하기 어려운 도구는 벤더가 회차의 공개 fixture 에 직접 실행해 원시 출력을 제출합니다. 점수는 벤치마크 코드가 계산하고, 결과는 "벤더 자체 보고, 독립 재현 안 됨" 표시와 함께 별도 등급으로 게시됩니다. 전체 규칙은 [docs/vendor-submission.ko.md](https://github.com/sca-bench/sca-benchmark/blob/main/docs/vendor-submission.ko.md)에 있습니다.

### 간단한 방법

`npm run try` 가 도구를 실행하고, 매니페스트를 채우고, 파일을 검사해 첨부할 zip 하나를 만듭니다. 방법은 [내 도구 평가하기](./evaluate.md#리더보드에-올리기)에 있습니다.

### 직접 만드는 방법

컨테이너 이미지 결과도 함께 내거나 자체 파이프라인에서 도구를 실행할 때 쓰는 순서입니다. 모든 명령은 [sca-bench/sca-benchmark](https://github.com/sca-bench/sca-benchmark) 를 받아 `npm install` 한 뒤 실행합니다.

1. 현재 회차의 입력을 받습니다: `npx tsx runner/cli.ts submission prepare <inputs>`. fixture 마다 입력을 `<inputs>/<fixture>/` 에 두고(원격 소스는 받아서 sha256 을 대조하고, 이미지는 sha256 해시로 고정한 참조로 줍니다), 입력 종류, 빌드 타깃, 평가 항목, 해시를 적은 `inputs.json` 을 씁니다. 목록만 필요하면 `submission inputs --out inputs.json` 을 씁니다.
2. 도구가 지원하는 입력 종류의 모든 fixture 에 도구를 실행합니다. 입력 종류가 같으면 설정도 같아야 합니다. fixture 마다 원시 출력 하나를 `<submission>/raw/<fixture>.<임의>.json` 으로 저장합니다. 형식은 CycloneDX JSON 또는 SPDX 2.x JSON 이고, 취약점은 CycloneDX 에서만 읽습니다.
3. `npx tsx runner/cli.ts submission hash <submission>` 이 raw 마다 sha256 을 담은 `submission.json` 을 만듭니다. 나머지 필드를 채웁니다: 도구 이름, 정확한 버전, 회차, 실행일, 실행 환경, 설정, 평가 항목, 지원 입력 종류, 취약점 DB 날짜(취약점 평가 항목을 낼 때), 연락처, 그리고 확인 항목 `singleConfiguration` 과 `publicationConsent`.
4. `npx tsx runner/cli.ts submission check <submission>` 이 매니페스트와 raw 를 검사하고, 빠진 fixture 와 읽지 못한 파일을 알리고, 점수 미리보기 표를 냅니다. 아무것도 쓰지 않습니다.
5. 이슈 템플릿 "도구 등재 요청"을 열어 제출 디렉토리를 zip 으로 묶어 첨부하거나 링크를 적습니다.

결과는 도구의 개발사나 개발사의 허락을 받은 사람만 제출할 수 있습니다. 다음 회차 측정을 시작하기 전까지 받고, 그 뒤에 낸 결과는 다음 회차에 반영합니다. 실행일과 취약점 DB 날짜를 점수와 함께 표시합니다. 지원한다고 밝힌 입력 종류의 fixture 에 raw 가 없으면 0 점이며, 우리가 실행하는 도구와 같은 규칙입니다.

### 검증과 게시

1. 운영자가 `submission import` 로 제출을 가져오고, 벤치마크 코드가 raw 를 다시 채점합니다. 벤더가 점수를 계산하지 않으며, check 오류가 있는 제출은 받지 않습니다.
2. 점수, 매니페스트, 원시 출력을 게시합니다. 버전, 회차, 실행일, 설정, 취약점 DB 날짜와 각 fixture 스냅샷과의 차이를 함께 보입니다.
3. 자체 보고 점수는 `<tool>@self-reported` 이름으로 저장하므로 우리가 직접 실행한 도구의 결과를 대신하지 않습니다. 한 회차에서는 가장 나중의 유효한 제출이 앞 제출을 대신하고, 앞 제출은 이력으로 남습니다.

### 중립성

- 유료 순위가 없습니다. 제출과 게시는 무료이고, 게시 순서와 표시는 다른 도구와 같은 규칙을 따릅니다.
- 벤더도 다른 사람과 같은 절차와 같은 근거 기준으로 정답에 이의를 제기합니다.
- 제출 결과가 공개 도구들과 크게 어긋나 확인이 필요하면, 운영자는 게시 전에 원인을 확인하고 그 내용을 결과와 함께 적을 수 있습니다.
