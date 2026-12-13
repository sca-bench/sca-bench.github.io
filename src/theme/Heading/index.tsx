/**
 * Heading 스위즐
 * Gemini docs처럼 제목·헤딩 옆에 "링크 복사" 버튼을 단다.
 * - 페이지 제목(h1): 항상 보이는 복사 버튼(페이지 URL 복사)
 * - h2~h6: hover 시 복사 버튼(해당 섹션 앵커 URL 복사)
 * 기본 동작(앵커 등록, sticky navbar 오프셋 클래스)은 유지한다.
 */
import React, {useCallback, useState} from 'react';
import clsx from 'clsx';
import {useLocation} from '@docusaurus/router';
import {translate} from '@docusaurus/Translate';
import {useAnchorTargetClassName} from '@docusaurus/theme-common';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import type {Props} from '@theme/Heading';

import styles from './styles.module.css';

function CopyLinkButton({anchor}: {anchor?: string}): JSX.Element {
  const [copied, setCopied] = useState(false);
  const onClick = useCallback(() => {
    if (typeof window === 'undefined') {
      return;
    }
    const {origin, pathname, href} = window.location;
    const url = anchor ? `${origin}${pathname}#${anchor}` : href.split('#')[0];
    window.navigator?.clipboard?.writeText(url);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  }, [anchor]);
  return (
    <button
      type="button"
      className={clsx(styles.copyBtn, copied && styles.copied)}
      onClick={onClick}
      aria-label={translate({
        id: 'theme.heading.copyLink',
        message: 'Copy link',
      })}
      title={
        copied
          ? translate({id: 'theme.heading.copied', message: 'Copied'})
          : translate({id: 'theme.heading.copyLink', message: 'Copy link'})
      }>
      <span className={styles.icon} aria-hidden="true" />
    </button>
  );
}

/** 문서가 아닌 라우트에서는 페이지 제목 복사 버튼을 달지 않는다(진단 B-10).
 *  404 는 이 스위즐을 쓰지 않는 자체 컴포넌트라 여기 목록에 없어도 된다.
 *  검색 결과는 테마가 제공하는 페이지라 경로로 걸러야 한다. */
const NO_TITLE_COPY = /^\/(?:[a-z]{2}\/)?search\/?$/;

export default function Heading({as: As, id, ...props}: Props): JSX.Element {
  const brokenLinks = useBrokenLinks();
  const anchorTargetClassName = useAnchorTargetClassName(id);
  const {pathname} = useLocation();

  // 페이지 제목(h1): 앵커 없음. 항상 보이는 페이지 링크 복사 버튼.
  if (As === 'h1') {
    return (
      <As
        {...props}
        id={undefined}
        className={clsx(styles.title, props.className)}>
        {props.children}
        {!NO_TITLE_COPY.test(pathname) && <CopyLinkButton />}
      </As>
    );
  }

  // id 없는 헤딩은 기본 렌더
  if (!id) {
    return <As {...props} id={undefined} />;
  }

  brokenLinks.collectAnchor(id);

  return (
    <As
      {...props}
      className={clsx(
        'anchor',
        styles.heading,
        anchorTargetClassName,
        props.className
      )}
      id={id}>
      {props.children}
      <CopyLinkButton anchor={id} />
    </As>
  );
}
