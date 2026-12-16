---
title: Fixture
description: 2026-12 회차의 검증 대상 54종을 생태계와 입력 유형별로 정리합니다.
sidebar_position: 4
---

# Fixture

fixture 는 정답 데이터가 딸린 검증용 입력입니다. 도구가 갈리도록 설계합니다. lockfile 이 있으면 대부분의 도구가 같은 결과로 모여 비교가 의미 없어지고, lockfile 이 없거나 빌드를 해야 전이 의존성이 풀리는 생태계(Gradle, Go 등)에서는 빌드를 이해하는 도구와 매니페스트 파서의 차이가 드러납니다.

2026-12 회차의 fixture 는 54종입니다. 소스 41, 컨테이너 이미지 3, 바이너리 8, 펌웨어 2 이고, 그중 12종은 취약점 정답이 완전해(`vulnComplete`) 취약점 precision 까지 채점합니다. fixture 는 `fixtures/<이름>/` 에, 정답은 `expected/<이름>.json` 에 있습니다.

lockfile 칸은 lockfile 이 있는지, 일부러 뺐는지, 해당 없는지를 나타냅니다.

## JavaScript(npm, Bun, pnpm)

| fixture | lockfile | 확인하는 것 |
|---|---|---|
| node-lock | 있음 | 기준선. lockfile 이 있으면 생성 도구들이 같은 결과를 냅니다 |
| npm-nolock | 없음 | node-lock 의 대조. lockfile 이 없으면 매니페스트 파서는 아무것도 찾지 못하고, 설치하거나 해석하는 도구만 전이 의존성까지 찾습니다 |
| npm-nonshipped | 있음 | 운영 의존성만 정답. 개발 의존성과 `examples/`, `test/` 아래 매니페스트의 의존성은 과탐입니다 |
| npm-vuln-pinned | 있음 | lodash 를 고정한 취약점 precision, CVE 별 GHSA 별칭 큐레이션(완전) |
| npm-vuln-transitive | 있음 | 전이 의존성에만 있는 취약점. 개발 의존성의 CVE 는 과탐입니다(완전) |
| bun-lock | 있음 | 텍스트 `bun.lock` 형식 읽기, 개발 의존성 제외 |
| pnpm-workspace | 있음 | 패키지 두 개인 pnpm 워크스페이스, 루트 개발 의존성 제외 |

## Python

| fixture | lockfile | 확인하는 것 |
|---|---|---|
| py-pinned | 없음(직접 의존성만 고정) | 직접 의존성만 고정했을 때 전이 해석 |
| py-range | 없음(범위 지정) | 범위 하한과 실제 설치 버전의 차이 |
| py-vuln-pinned | 있음(`==` 고정) | PyPI 취약점 precision. 수정 버전 경계와 다른 생태계의 같은 이름 패키지를 과탐 함정으로 둡니다(완전) |
| uv-lock | 있음 | `uv.lock` 형식, dev 그룹 제외 |
| app-saleor | 있음(uv.lock) | 실제 애플리케이션(Saleor 3.23.54). 운영 설치 패키지 151개가 정답이고, lockfile 의 개발 그룹과 Windows 전용 항목은 과탐입니다 |
| license-metadata-hard | 있음 | 라이선스만 비교. 메타데이터가 비었거나 비표준이거나 LICENSE 파일과 다르거나, 예외 표현과 이중 라이선스인 경우 |

## Java(Maven, Gradle, Android)

| fixture | lockfile | 확인하는 것 |
|---|---|---|
| java-maven | 없음(pom) | 매니페스트 파싱과 빌드 분석의 차이, Log4Shell 포함 |
| maven-duplicate-dependency | 없음(pom) | 같은 의존성을 두 번 선언한 POM. Maven 3.9 는 경고만 내고 해석합니다 |
| maven-scope-mix | 없음(pom) | compile, optional, provided, system, test scope 혼합. 정답은 war 의 `WEB-INF/lib` |
| maven-vuln-pinned | 없음(pom) | 취약점 precision 과 recall. 두 CVE 는 전이 의존성을 해석해야 찾고, test scope 의 CVE 는 과탐 함정입니다(완전) |
| maven-shaded-dependency | 없음(pom) | 패키지 이름을 바꾼 Netty 를 내장한 의존성(grpc-netty-shaded). 적용 CVE 39건 중 38건이 내장된 코드에 있습니다(완전) |
| gradle-nolock | 없음 | 빌드 의존이 강한 생태계의 전이 검출 |
| gradle-lock | 있음 | gradle-nolock 의 대조. lock 이 있으면 도구들이 같은 결과를 냅니다 |
| gradle-samename-subproject | 없음 | 루트와 하위 프로젝트의 이름, group, version 이 같은 빌드 |
| gradle-distinct-subproject | 없음 | 대조. 루트 이름만 다릅니다 |
| gradle-toolchain25 | 없음 | Java 25 툴체인을 선언한 빌드 |
| gradle-wrapper-legacy | 없음 | 해석하려면 JDK 11 이 필요한 Gradle 6.9.4 wrapper |
| android-app | 없음 | R8 축소 후 release APK. 해석되지만 R8 로 모두 잘린 14종은 과탐입니다 |
| android-flavor | 없음 | 제품 플레이버. 정답은 free release 변형이고, paid 전용 의존성은 함정입니다 |

## Go

| fixture | lockfile | 확인하는 것 |
|---|---|---|
| go-mod | 있음(go.sum) | Linux 빌드에 링크되지 않는 Windows 전용 전이 모듈 |
| go-midsize | 있음(go.sum) | 실행 파일에 코드가 남은 모듈이 64개인 실제 프로그램. go.sum 에만 있거나 링커가 코드를 모두 지운 모듈은 과탐입니다 |
| app-caddy | 있음(go.sum) | 실제 애플리케이션(Caddy v2.11.9). 실행 파일에 코드가 남은 모듈은 155개입니다 |
| go-vuln-subpackage | 있음(go.sum) | 한 모듈의 하위 패키지별 권고, CVE 별칭이 없는 GHSA(완전) |
| go-reach-called | 있음(go.sum) | 도달성. 영향 함수를 호출합니다 |
| go-reach-uncalled | 있음(go.sum) | 도달성. 같은 모듈이지만 영향 함수를 호출하지 않습니다 |

## 그 밖의 소스 생태계

| fixture | 생태계 | lockfile | 확인하는 것 |
|---|---|---|---|
| rust-cargo | Rust | 없음 | `Cargo.lock` 없는 `Cargo.toml` |
| app-bat | Rust | 있음(Cargo.lock) | 실제 애플리케이션(bat v0.27.0). lockfile 의 크레이트 299개 중 릴리스 실행 파일에 코드가 남은 142개가 정답입니다 |
| cpp-conan | C/C++(Conan 2) | 없음 | 전이 의존성이 있는 정적 링크. 빌드에만 쓰는 도구 의존성은 함정입니다 |
| php-nolock | PHP(Composer) | 없음 | lockfile 없는 해석, `require-dev` 제외 |
| app-bookstack | PHP(Composer), JavaScript | 있음 | 실제 애플리케이션(BookStack v26.12). 커밋된 JavaScript 묶음과 복사해 포함한 라이브러리까지 운영 배포물의 컴포넌트 165개가 정답입니다 |
| ruby-nolock | Ruby(Bundler) | 없음 | lockfile 없는 해석, development 와 test 그룹 제외 |
| src-licenses | 소스 파일 | 해당 없음 | 소스 파일 단위 라이선스 |
| license-mix | 소스 파일 | 해당 없음 | 여러 라이선스와 복사된 라이선스가 섞인 소스 |
| aibom-model-files | AI 모델 파일 | 해당 없음 | 모델 파일 6개의 검출, 형식, 위험 직렬화 |

## 컨테이너 이미지

| fixture | 확인하는 것 |
|---|---|
| container-image | alpine:3.18 의 apk 패키지. linux/amd64 sha256 해시로 고정 |
| image-log4shell | log4j-core 2.14.1 jar 만 담은 앱 계층, OS 패키지 없음(완전) |
| image-debian-backport | distroless 기반 이미지의 Debian 백포트 수정. 고칠 버전은 Debian 리비전입니다(완전) |

## 바이너리와 펌웨어

| fixture | 입력 | 확인하는 것 |
|---|---|---|
| binary-busybox | ELF | BusyBox 공식 static 릴리스, 체크섬 고정 |
| binary-go | Mach-O | 빌드 정보로 Go 모듈 검출, 전이 모듈 포함 |
| go-reach-called-bin | ELF | 바이너리 심볼로 판정하는 도달성, 영향 함수 호출 |
| go-reach-uncalled-bin | ELF | 바이너리 심볼로 판정하는 도달성, 영향 함수 미호출 |
| maven-uber-jar | JAR | 라이브러리 6개를 합친 JAR, Maven 메타데이터 유지(완전) |
| maven-uber-jar-bare | JAR | 같은 유형의 JAR 에서 Maven 메타데이터와 manifest 를 지워 좌표 정보가 없는 경우(완전) |
| maven-shade-relocated | JAR | 같은 라이브러리의 패키지 이름을 relocation 으로 바꾼 경우(완전) |
| maven-patched-fork | JAR | 보안 수정을 백포트해 다시 빌드한 commons-text 1.9. 이미 고친 CVE 를 내면 과탐입니다(완전) |
| firmware-busybox | squashfs | 펌웨어 파일 시스템 풀기 |
| firmware-openwrt | squashfs | OpenWrt 25.12.6 x86/64 공식 rootfs, 설치 기록의 패키지 182개 |

## 설계 원칙

- 대조 쌍은 조건 하나만 다르게 둡니다. node-lock 과 npm-nolock, gradle-samename-subproject 와 gradle-distinct-subproject 가 그 예입니다.
- 정답은 빌드나 설치로 도출하고, 다시 실행할 스크립트와 함께 기록하며, 작성자와 분리해 검토합니다. [방법론](./methodology.md#verification)을 참고하세요.
- 새 fixture 는 회차의 도구 버전을 확정한 뒤에 공개하고, 기존 fixture 평균과 새 fixture 평균을 나란히 보여 줍니다.

fixture 별 발견 사항을 담은 상세 표는 벤치마크 저장소의 [docs/fixtures.md](https://github.com/sca-bench/sca-benchmark/blob/main/docs/fixtures.md)에 있습니다. <LeaderboardLink>리더보드</LeaderboardLink>의 fixture 블록에서는 점수, 미탐, 과탐과 큐레이션한 근거를 함께 볼 수 있습니다.
