#!/usr/bin/env python3
"""How it works 페이지의 다이어그램 네 개를 영어판과 한국어판 SVG 로 만든다.

사용: python3 scripts/diagrams/how_it_works.py
출력: static/img/how-it-works/{flow,where,items,round}.{en,ko}.svg

글자는 여기서만 고친다. 그림은 밝은 바탕의 카드로 그려 사이트의 밝은 테마와 어두운 테마 모두에서 읽힌다.
"""
from pathlib import Path
from xml.sax.saxutils import escape

OUT = Path(__file__).resolve().parents[2] / "static" / "img" / "how-it-works"

FONT = "system-ui, -apple-system, 'Segoe UI', 'Apple SD Gothic Neo', 'Noto Sans KR', 'Malgun Gothic', sans-serif"
STYLE = f"""
  text {{ font-family: {FONT}; }}
  .bg {{ fill: #f6f8fa; }}
  .box {{ fill: #ffffff; stroke: #d0d7de; stroke-width: 1.5; }}
  .key {{ fill: #ddf4ff; stroke: #54aeff; stroke-width: 1.5; }}
  .truth {{ fill: #fff8c5; stroke: #d4a72c; stroke-width: 1.5; }}
  .side {{ fill: #ffffff; stroke: #8c959f; stroke-width: 1.5; stroke-dasharray: 6 4; }}
  .t {{ font-size: 17px; font-weight: 600; fill: #1f2328; }}
  .s {{ font-size: 14px; fill: #424a53; }}
  .h {{ font-size: 12px; font-weight: 600; fill: #6e7781; letter-spacing: .02em; }}
  .n {{ font-size: 13px; font-weight: 700; fill: #ffffff; }}
  .dot {{ fill: #0969da; }}
  .lbl {{ font-size: 13px; fill: #57606a; }}
  .xs {{ font-size: 10.5px; fill: #424a53; }}
  .arrow {{ stroke: #57606a; stroke-width: 1.8; fill: none; marker-end: url(#a); }}
"""


def svg(w: int, h: int, title: str, body: list[str]) -> str:
    return "\n".join([
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" aria-label="{escape(title)}">',
        f"<title>{escape(title)}</title>",
        f"<style>{STYLE}</style>",
        '<defs><marker id="a" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">'
        '<path d="M0,0 L10,5 L0,10 z" fill="#57606a"/></marker></defs>',
        f'<rect class="bg" x="0" y="0" width="{w}" height="{h}" rx="14"/>',
        *body,
        "</svg>",
    ]) + "\n"


def text(x: float, y: float, s: str, cls: str, anchor: str = "middle") -> str:
    return f'<text class="{cls}" x="{x}" y="{y}" text-anchor="{anchor}">{escape(s)}</text>'


def card(x: float, y: float, w: float, h: float, title: str, lines: list[str], cls: str = "box") -> list[str]:
    out = [f'<rect class="{cls}" x="{x}" y="{y}" width="{w}" height="{h}" rx="10"/>', text(x + w / 2, y + 30, title, "t")]
    for i, line in enumerate(lines):
        out.append(text(x + w / 2, y + 54 + i * 19, line, "s"))
    return out


# 1. 채점 흐름 ---------------------------------------------------------------
FLOW = {
    "en": {
        "title": "How a score is made: fixtures run through SCA tools, outputs are normalized and compared with ground truth from the actual build",
        "boxes": [
            ("Fixture", ["A pinned test project:", "source, image,", "binary or firmware"]),
            ("SCA tools", ["10 open source tools,", "versions pinned", "in tools.lock"]),
            ("Normalize", ["Tool output to purl,", "SPDX license and", "CVE identifiers"]),
            ("Score", ["Compare with the", "ground truth, one", "evaluation item at a time"]),
            ("Leaderboard", ["Scores, raw outputs", "and ground truth", "are all public"]),
        ],
        "truth": ("Ground truth", ["Curated from the actual build for", "one target (linux/amd64), reviewed", "separately, rebuilt by a script each round"]),
        "build": "build for the target",
    },
    "ko": {
        "title": "점수가 만들어지는 과정: 검증 대상을 SCA 도구로 스캔하고, 출력을 정규화해 실제 빌드 결과로 만든 정답과 대조한다",
        "boxes": [
            ("검증 대상(fixture)", ["버전을 고정한 시험용", "프로젝트: 소스, 이미지,", "바이너리, 펌웨어"]),
            ("SCA 도구", ["오픈소스 도구 10종,", "버전은 tools.lock 에", "고정"]),
            ("정규화", ["도구 출력을 purl,", "SPDX 라이선스,", "CVE 식별자로 맞춤"]),
            ("채점", ["정답과 대조해", "평가 항목마다", "따로 채점"]),
            ("리더보드", ["점수, 원시 출력,", "정답을 모두", "공개"]),
        ],
        "truth": ("정답(ground truth)", ["정해진 빌드 타깃(linux/amd64)의 실제", "빌드 결과로 큐레이션하고 따로 검토,", "회차마다 스크립트로 다시 빌드해 확인"]),
        "build": "빌드 타깃으로 빌드",
    },
}


def flow(lang: str) -> str:
    d = FLOW[lang]
    W, H = 1000, 380
    bw, bh, gap, x0, y0 = 168, 120, 30, 16, 36
    body: list[str] = []
    xs = [x0 + i * (bw + gap) for i in range(5)]
    for i, (title, lines) in enumerate(d["boxes"]):
        body += card(xs[i], y0, bw, bh, title, lines, "key" if i == 3 else "box")
        if i < 4:
            body.append(f'<path class="arrow" d="M{xs[i] + bw + 3},{y0 + bh / 2} L{xs[i + 1] - 4},{y0 + bh / 2}"/>')
    # 정답 카드: 채점 아래
    tw, th = 330, 118
    tx, ty = xs[3] + bw / 2 - tw / 2 - 40, 236
    body += card(tx, ty, tw, th, d["truth"][0], d["truth"][1], "truth")
    cx = xs[3] + bw / 2
    body.append(f'<path class="arrow" d="M{cx},{ty - 2} L{cx},{y0 + bh + 5}"/>')
    # 검증 대상에서 정답으로: 빌드
    fx = xs[0] + bw / 2
    body.append(f'<path class="arrow" d="M{fx},{y0 + bh + 2} L{fx},{ty + th / 2} L{tx - 4},{ty + th / 2}"/>')
    body.append(text(fx + 14, ty + th / 2 - 10, d["build"], "lbl", "start"))
    return svg(W, H, d["title"], body)


# 2. 평가 항목 ---------------------------------------------------------------
ITEMS = {
    "en": {
        "title": "Evaluation items: what each one fixes, what it compares and how it is scored",
        "rows": ["FIXED", "COMPARED", "METRICS"],
        "cards": [
            ("Components", [["Input pinned and built", "for one target"], ["Package identity", "(purl name and version)"], ["precision, recall, F1"]]),
            ("Licenses", [["The components the", "tool found"], ["License by family", "(SPDX identifiers)"], ["match rate,", "missing count"]]),
            ("Vulnerabilities", [["Vulnerable versions and", "one-day DB snapshot"], ["CVE identifiers", "and their aliases"], ["recall, precision (complete", "truth only), remediation"]]),
            ("Reachability", [["Same module, called", "and not called"], ["VEX verdict per CVE", "(affected or not)"], ["called kept,", "uncalled filtered"]]),
        ],
        "note": "SBOM quality (CISA 2026 minimum elements) is not scored against ground truth and has its own table.",
    },
    "ko": {
        "title": "평가 항목: 항목마다 고정하는 것, 비교하는 것, 지표",
        "rows": ["고정하는 것", "비교하는 것", "지표"],
        "cards": [
            ("컴포넌트", [["입력을 고정하고", "한 빌드 타깃으로 빌드"], ["패키지 식별자", "(purl 이름과 버전)"], ["precision, recall, F1"]]),
            ("라이선스", [["도구가 찾은", "컴포넌트"], ["라이선스 패밀리", "(SPDX 식별자)"], ["일치율, 누락 수"]]),
            ("취약점", [["취약 버전과 같은 날", "동결한 DB 스냅샷"], ["CVE 식별자와", "별칭"], ["recall, precision(완전한", "정답만), 대응율"]]),
            ("도달성", [["같은 모듈을 호출하는", "경우와 안 하는 경우"], ["CVE 별 VEX 판정", "(affected 여부)"], ["호출 유지율,", "미호출 제외율"]]),
        ],
        "note": "SBOM 품질(CISA 2026 최소 요소)은 정답과 대조하지 않으며 별도 표로 보인다.",
    },
}


def items(lang: str) -> str:
    d = ITEMS[lang]
    W, H = 1000, 410
    cw, gap, x0, y0 = 232, 12, 16, 20
    body: list[str] = []
    for i, (title, sections) in enumerate(d["cards"]):
        x = x0 + i * (cw + gap)
        body.append(f'<rect class="box" x="{x}" y="{y0}" width="{cw}" height="330" rx="10"/>')
        body.append(f'<rect class="key" x="{x}" y="{y0}" width="{cw}" height="46" rx="10"/>')
        body.append(text(x + cw / 2, y0 + 30, title, "t"))
        y = y0 + 76
        for r, lines in enumerate(sections):
            body.append(text(x + 18, y, d["rows"][r], "h", "start"))
            for j, line in enumerate(lines):
                body.append(text(x + 18, y + 22 + j * 19, line, "s", "start"))
            y += 88
    body.append(text(W / 2, 382, d["note"], "lbl"))
    return svg(W, H, d["title"], body)


# 3. 회차 절차 ---------------------------------------------------------------
ROUND = {
    "en": {
        "title": "How a round runs, from the test plan to publication",
        "steps": [
            ("Test plan", ["fixtures, versions", "and DB date,", "as an issue"]),
            ("Comments open", ["anyone can comment", "on the test plan", "issue"]),
            ("Measure", ["DBs frozen, then 10", "tools on the standard", "GitHub runner"]),
            ("Gate", ["empty or dropped", "cells need a", "recorded decision"]),
            ("Review", ["14 days of comments", "on draft results", "(not started yet)"]),
            ("Publish", ["leaderboard, raw", "outputs, comments", "and how handled"]),
        ],
        "env": "Same pinned environment in every round: tool versions, JDK, SDK images, dependency caches",
        "side": ["Existing and new fixtures: each round adds new fixtures, and each tool's average on them", "is shown next to its average on the existing ones, to make tuning to the public set visible."],
    },
    "ko": {
        "title": "회차 절차: 시험 계획 공개부터 게시까지",
        "steps": [
            ("시험 계획 공개", ["fixture, 도구 버전,", "DB 동결일을", "이슈로 공개"]),
            ("의견 접수", ["시험 계획 이슈에서", "누구나 의견을", "낼 수 있음"]),
            ("측정", ["DB 를 동결하고", "표준 GitHub 러너에서", "도구 10종 실행"]),
            ("게시 전 점검", ["비거나 급감한 칸은", "판정을 기록해야", "다음 단계로"]),
            ("검토", ["초안 결과에 14일간", "의견을 받음", "(운영 초기에는 생략)"]),
            ("게시", ["리더보드, 원시 출력,", "받은 의견과", "처리 결과"]),
        ],
        "env": "회차마다 같은 고정 환경: 도구 버전, JDK, SDK 이미지, 의존성 캐시",
        "side": ["기존 fixture 와 새 fixture: 회차마다 새 fixture 를 넣고, 도구별로 기존 fixture 평균과", "새 fixture 평균을 나란히 보여 공개 세트에 맞춘 조정을 드러낸다."],
    },
}


def round_(lang: str) -> str:
    d = ROUND[lang]
    W, H = 1000, 350
    bw, gap, x0, y0, bh = 150, 12, 16, 26, 150
    body: list[str] = []
    xs = [x0 + i * (bw + gap) for i in range(6)]
    for i, (title, lines) in enumerate(d["steps"]):
        x = xs[i]
        body.append(f'<rect class="{"key" if i in (2, 3) else "box"}" x="{x}" y="{y0}" width="{bw}" height="{bh}" rx="10"/>')
        # 단계 번호는 제목 위 가운데에 둔다(제목과 겹치지 않게)
        body.append(f'<circle class="dot" cx="{x + bw / 2}" cy="{y0 + 20}" r="11"/>')
        body.append(text(x + bw / 2, y0 + 25, str(i + 1), "n"))
        body.append(text(x + bw / 2, y0 + 56, title, "t"))
        for j, line in enumerate(lines):
            body.append(text(x + bw / 2, y0 + 80 + j * 19, line, "s"))
        if i < 5:
            body.append(f'<path class="arrow" d="M{x + bw + 1},{y0 + bh / 2} L{xs[i + 1] - 2},{y0 + bh / 2}"/>')
    # 측정과 점검 아래 고정 환경 설명
    body.append(text(W / 2, y0 + bh + 30, d["env"], "lbl"))
    # 기존 fixture 와 새 fixture 비교(점선)
    sy = y0 + bh + 56
    body.append(f'<rect class="side" x="{x0}" y="{sy}" width="{W - 2 * x0}" height="72" rx="10"/>')
    for j, line in enumerate(d["side"]):
        body.append(text(W / 2, sy + 30 + j * 20, line, "s"))
    return svg(W, H, d["title"], body)


# 4. 도구가 실행되는 곳 -------------------------------------------------------
WHERE = {
    "en": {
        "title": "Where the tools run: a GitHub Actions workflow on the standard runner, one fresh runner per tool",
        "header": "GitHub Actions: the measure workflow on the standard runner (ubuntu-latest, linux/amd64)",
        "snapshot": ("1. Freeze DBs", ["one job freezes 5", "vulnerability databases", "on the same day"]),
        "measure": "2. Measure: one fresh runner per tool, in parallel",
        "steps_title": "IN EACH JOB",
        "steps": ["install the version pinned in tools.lock", "load the frozen database snapshot", "warm the Maven, Gradle and Go caches", "scan every fixture, keep the raw output"],
        "note": "Tools run directly on the runner. BomLens runs inside its own container images.",
        "combine": ("3. Combine", ["merge the 10 results,", "gate against the previous", "round, run all tests"]),
        "inputs": [
            ("Benchmark repository", ["fixtures, ground truth,", "tools.lock and adapters"]),
            ("Public registries", ["images pinned by sha256,", "packages the builds fetch"]),
            ("Round results", ["scores, raw outputs, logs;", "reviewed, then published"]),
        ],
    },
    "ko": {
        "title": "도구가 실행되는 곳: 표준 GitHub 러너의 워크플로, 도구마다 새 러너 하나",
        "header": "GitHub Actions: 표준 러너(ubuntu-latest, linux/amd64)에서 도는 measure 워크플로",
        "snapshot": ("1. DB 동결", ["한 작업이 취약점 DB", "5종을 같은 날", "동결"]),
        "measure": "2. 측정: 도구마다 새 러너 하나, 동시에 실행",
        "steps_title": "작업마다 하는 일",
        "steps": ["tools.lock 에 고정한 버전 설치", "동결한 DB 스냅샷 불러오기", "Maven, Gradle, Go 캐시 미리 채우기", "모든 fixture 스캔, 원시 출력 보관"],
        "note": "도구는 러너에서 바로 실행되고, BomLens 는 자체 컨테이너 이미지 안에서 실행된다.",
        "combine": ("3. 합치기", ["결과 10개를 합치고", "이전 회차와 비교 점검,", "전체 테스트 실행"]),
        "inputs": [
            ("벤치마크 저장소", ["fixture, 정답,", "tools.lock, 어댑터"]),
            ("공개 레지스트리", ["sha256 으로 고정한 이미지,", "빌드가 받는 패키지"]),
            ("회차 결과", ["점수, 원시 출력, 로그,", "검토 후 게시"]),
        ],
    },
}

TOOLS = ["syft", "trivy", "grype", "osv-scanner", "osv-scalibr", "cdxgen", "BomLens", "ORT", "dependency-check", "ScanCode"]


def where(lang: str) -> str:
    d = WHERE[lang]
    W, H = 1000, 572
    body: list[str] = []
    # GitHub Actions 영역
    body.append('<rect class="side" x="16" y="16" width="968" height="372" rx="12"/>')
    body.append(text(36, 46, d["header"], "t", "start"))
    # 1. 동결
    body += card(36, 78, 190, 140, d["snapshot"][0], d["snapshot"][1])
    # 2. 측정
    mx, my, mw, mh = 256, 70, 488, 300
    body.append(f'<rect class="key" x="{mx}" y="{my}" width="{mw}" height="{mh}" rx="10"/>')
    body.append(text(mx + mw / 2, my + 28, d["measure"], "t"))
    tw, th, tg = 90, 32, 4.5
    for i, name in enumerate(TOOLS):
        c, r = i % 5, i // 5
        x = mx + 16 + c * (tw + tg)
        y = my + 46 + r * (th + 8)
        body.append(f'<rect class="box" x="{x}" y="{y}" width="{tw}" height="{th}" rx="6"/>')
        body.append(text(x + tw / 2, y + 21, name, "s" if len(name) < 14 else "xs"))
    y = my + 146
    body.append(text(mx + 18, y, d["steps_title"], "h", "start"))
    for j, line in enumerate(d["steps"]):
        body.append(f'<circle class="dot" cx="{mx + 27}" cy="{y + 21 + j * 24}" r="9"/>')
        body.append(text(mx + 27, y + 25 + j * 24, str(j + 1), "n"))
        body.append(text(mx + 44, y + 26 + j * 24, line, "s", "start"))
    body.append(text(mx + 18, my + mh - 16, d["note"], "lbl", "start"))
    # 3. 합치기
    body += card(774, 78, 190, 140, d["combine"][0], d["combine"][1])
    body.append(f'<path class="arrow" d="M228,148 L{mx - 4},148"/>')
    body.append(f'<path class="arrow" d="M{mx + mw + 2},148 L770,148"/>')
    # 아래: 입력과 결과
    xs = [36, 356, 676]
    for i, (title, lines) in enumerate(d["inputs"]):
        x = xs[i]
        cls = "truth" if i == 2 else "box"
        body += card(x, 422, 288, 118, title, lines, cls)
    body.append(f'<path class="arrow" d="M180,420 L180,300 L{mx - 4},300"/>')
    body.append(f'<path class="arrow" d="M500,420 L500,{my + mh + 4}"/>')
    body.append(f'<path class="arrow" d="M869,222 L869,418"/>')
    return svg(W, H, d["title"], body)


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for lang in ("en", "ko"):
        (OUT / f"flow.{lang}.svg").write_text(flow(lang), encoding="utf-8")
        (OUT / f"items.{lang}.svg").write_text(items(lang), encoding="utf-8")
        (OUT / f"round.{lang}.svg").write_text(round_(lang), encoding="utf-8")
        (OUT / f"where.{lang}.svg").write_text(where(lang), encoding="utf-8")


if __name__ == "__main__":
    main()
