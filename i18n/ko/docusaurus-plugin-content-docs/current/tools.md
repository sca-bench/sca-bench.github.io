---
title: 도구와 트랙
description: 측정하는 도구와, 공개 재현 트랙과 자체 보고 트랙의 차이를 설명합니다.
sidebar_position: 5
---

# 도구와 트랙

## 공개 재현 트랙

공개 리더보드에는 누구나 같은 버전으로 다시 실행해 같은 결과를 얻을 수 있는 도구만 싣습니다. 모두 오픈소스이고, `tools.lock` 에 고정한 버전으로 설치합니다.

| 도구 | 역할 | 평가 항목 |
|---|---|---|
| [syft](https://github.com/anchore/syft) | SBOM 생성 | 컴포넌트, 라이선스 |
| [cdxgen](https://github.com/CycloneDX/cdxgen) | SBOM 생성, 빌드 해석 가능 | 컴포넌트, 라이선스 |
| [trivy](https://github.com/aquasecurity/trivy) | SBOM 생성과 취약점 매칭 | 컴포넌트, 라이선스, 취약점 |
| [bomlens](https://github.com/sktelecom/bomlens) | 컨테이너에서 빌드를 해석하는 SBOM 생성, 취약점은 Trivy | 컴포넌트, 라이선스, 취약점 |
| [osv-scanner](https://github.com/google/osv-scanner) | 취약점 매칭(OSV.dev) | 컴포넌트, 취약점 |
| [grype](https://github.com/anchore/grype) | 취약점 매칭 | 컴포넌트(취약 패키지만), 취약점 |
| [dependency-check](https://github.com/dependency-check/DependencyCheck) | 취약점 매칭(NVD, CPE 매칭) | 컴포넌트, 취약점 |
| [osv-scalibr](https://github.com/google/osv-scalibr) | 컴포넌트 추출 | 컴포넌트 |
| [scancode](https://github.com/aboutcode-org/scancode-toolkit) | 파일 단위 라이선스 검출 | 파일 라이선스 |
| [ort](https://github.com/oss-review-toolkit/ort) | 호스트 빌드 도구로 의존성 분석 | 컴포넌트, 라이선스 |

SBOM 생성 도구는 취약점 평가 항목에서 채점하지 않습니다. 빌드를 실행하는 도구는 해당 생태계의 빌드 도구와 런타임이 필요하며, 도구가 처리하지 못한 fixture 는 결과를 숨기지 않고 오류로 표시합니다.

도구는 공개 릴리스 그대로 실행합니다. 회차 결과를 보고 고친 개선분은 다음 회차에 반영하며, 회차 안에서 한 도구만 다시 재지 않습니다.

## 자체 보고 트랙

라이선스나 계정이 필요해 누구나 다시 실행할 수는 없는 도구도 있습니다. 이런 도구는 벤더가 공개 fixture 에 직접 실행해 원시 출력을 제출할 수 있습니다. 벤치마크는 제출된 출력을 자체 채점 코드로 다시 채점하며, 벤더가 점수를 계산하지 않습니다. 결과는 "독립 재현 안 됨" 표기와 함께 별도의 자체 보고 등급으로 게시하고, 재현 가능 순위와 섞지 않습니다. 절차는 [도구 제출](./submit.md)에 있습니다.

## 비공개 검증 fixture

공개 fixture 에 맞춰 조정된 도구를 가려내려고, 운영자는 같은 유형의 비공개 fixture 를 따로 유지합니다. 같은 도구를 실행해 공개 평균과 비교하고, 공개 평균이 비공개 검증 평균보다 뚜렷이 높으면(0.2 이상) 과적합 신호로 표시합니다. 운영자가 공개 fixture 를 BomLens 수정에도 쓰므로, 2027년 회차부터는 BomLens 의 두 평균 차이를 회차마다 공개합니다([소개](./about.md) 참조). 비공개 검증 fixture 의 입력과 정답, 그 밖의 개별 점수는 공개하지 않습니다. 공개하면 과적합을 막는 효과가 사라지기 때문입니다. 벤더 제출 결과에는 비공개 검증을 적용할 수 없으며, 결과에 그 사실을 표시합니다.

## 다음 후보

다음 회차에 검토하는 도구와 아직 넣지 않은 이유는 [로드맵](./roadmap.md)에 있습니다.
