#!/usr/bin/env python3
"""How it works 페이지의 다이어그램 세 개를 영어판과 한국어판 SVG 로 만든다.

사용: python3 scripts/diagrams/how_it_works.py
출력: static/img/how-it-works/{flow,items,round}.{en,ko}.svg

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
        "note": "SBOM quality (CISA 2026 minimum elements) has its own table and is not part of the overall score.",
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
        "note": "SBOM 품질(CISA 2026 최소 요소)은 별도 표로 보이고 종합 점수에는 넣지 않는다.",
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
            ("Test plan", ["fixtures, versions,", "DB date and holdout", "hashes, as an issue"]),
            ("Notify", ["every tool's", "maintainers get the", "same plan"]),
            ("Measure", ["DBs frozen, then 10", "tools on the standard", "GitHub runner"]),
            ("Gate", ["empty or dropped", "cells need a", "recorded decision"]),
            ("Review", ["14 days for", "maintainers and", "external reviewers"]),
            ("Publish", ["leaderboard, raw", "outputs, comments", "and how handled"]),
        ],
        "env": "Same pinned environment in every round: tool versions, JDK, SDK images, dependency caches",
        "side": ["Private validation fixtures: the same tools also run on fixtures kept private, and their average", "is compared with the public fixtures to catch tools tuned to the public set."],
    },
    "ko": {
        "title": "회차 절차: 시험 계획 공개부터 게시까지",
        "steps": [
            ("시험 계획 공개", ["fixture, 도구 버전,", "DB 동결일, 비공개 검증", "해시를 이슈로 공개"]),
            ("메인테이너 통지", ["측정하는 모든 도구의", "메인테이너에게", "같은 계획을 통지"]),
            ("측정", ["DB 를 동결하고", "표준 GitHub 러너에서", "도구 10종 실행"]),
            ("게시 전 점검", ["비거나 급감한 칸은", "판정을 기록해야", "다음 단계로"]),
            ("검토", ["메인테이너와", "외부 검토자에게", "14일"]),
            ("게시", ["리더보드, 원시 출력,", "받은 의견과", "처리 결과"]),
        ],
        "env": "회차마다 같은 고정 환경: 도구 버전, JDK, SDK 이미지, 의존성 캐시",
        "side": ["비공개 검증 fixture: 같은 도구를 공개하지 않은 fixture 에도 실행해 공개 fixture 평균과", "비교한다. 공개 fixture 에만 맞춘 도구를 가려낸다."],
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
    # 비공개 검증 확인(점선)
    sy = y0 + bh + 56
    body.append(f'<rect class="side" x="{x0}" y="{sy}" width="{W - 2 * x0}" height="72" rx="10"/>')
    for j, line in enumerate(d["side"]):
        body.append(text(W / 2, sy + 30 + j * 20, line, "s"))
    return svg(W, H, d["title"], body)


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for lang in ("en", "ko"):
        (OUT / f"flow.{lang}.svg").write_text(flow(lang), encoding="utf-8")
        (OUT / f"items.{lang}.svg").write_text(items(lang), encoding="utf-8")
        (OUT / f"round.{lang}.svg").write_text(round_(lang), encoding="utf-8")


if __name__ == "__main__":
    main()
