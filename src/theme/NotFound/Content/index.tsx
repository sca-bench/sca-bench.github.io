/**
 * 404 page, adapted from the Trusted OSS website (MIT, see NOTICE).
 *
 * GitHub Pages serves the root 404.html for every missing path, so a broken
 * link under /ko/ receives the English page. The component detects that case
 * after mount and redraws itself in Korean in place, keeping the address so
 * the reader can see which link broke.
 */

import React, {useEffect, useState} from 'react';
import clsx from 'clsx';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

import styles from './styles.module.css';

type Destination = {
  href: string;
  title: string;
  desc: string;
};

/** Korean fallback text. Used inside the English bundle, so translate() cannot supply it. */
const KO = {
  title: '찾으시는 페이지가 없습니다',
  lead: '주소가 바뀌었거나 삭제된 페이지입니다. 아래에서 골라 이어가세요.',
  requested: '찾지 못한 주소',
  destinations: [
    {href: '/ko/docs', title: '소개', desc: 'SCA Bench 가 무엇을 재는지'},
    {href: '/ko/docs/methodology', title: '방법론', desc: '정답 기준과 평가 항목별 고정 변수'},
    {href: '/ko/docs/fixtures', title: 'Fixture', desc: '최근 회차의 검증 대상'},
    {href: '/ko/docs/submit', title: '도구 제출', desc: '리더보드에 도구를 올리는 방법'},
  ] as Destination[],
};

function useDestinations(): Destination[] {
  return [
    {
      href: '/docs',
      title: translate({id: 'notFound.link.intro.title', message: 'Introduction'}),
      desc: translate({
        id: 'notFound.link.intro.desc',
        message: 'What SCA Bench measures',
      }),
    },
    {
      href: '/docs/methodology',
      title: translate({id: 'notFound.link.methodology.title', message: 'Methodology'}),
      desc: translate({
        id: 'notFound.link.methodology.desc',
        message: 'Ground truth and fixed variables per axis',
      }),
    },
    {
      href: '/docs/fixtures',
      title: translate({id: 'notFound.link.fixtures.title', message: 'Fixtures'}),
      desc: translate({
        id: 'notFound.link.fixtures.desc',
        message: 'The test inputs of the latest round',
      }),
    },
    {
      href: '/docs/submit',
      title: translate({id: 'notFound.link.submit.title', message: 'Submit your tool'}),
      desc: translate({
        id: 'notFound.link.submit.desc',
        message: 'How a tool gets on the leaderboard',
      }),
    },
  ];
}

/** Whether the English bundle is serving a /ko/ path as the fallback. True only after mount. */
function useKoreanFallback(): {active: boolean; path: string} {
  const {
    i18n: {currentLocale, defaultLocale},
  } = useDocusaurusContext();
  const [state, setState] = useState({active: false, path: ''});

  useEffect(() => {
    if (currentLocale !== defaultLocale) {
      return;
    }
    const {pathname} = window.location;
    if (pathname === '/ko' || pathname.startsWith('/ko/')) {
      setState({active: true, path: pathname});
    }
  }, [currentLocale, defaultLocale]);

  return state;
}

export default function NotFoundContent({
  className,
}: {
  className?: string;
}): JSX.Element {
  const localized = useDestinations();
  const ko = useKoreanFallback();
  const destinations = ko.active ? KO.destinations : localized;

  return (
    <main className={clsx(styles.wrap, className)}>
      {ko.active && (
        <Head>
          <html lang="ko" />
          <title>{`${KO.title} · SCA Bench`}</title>
        </Head>
      )}
      <p className={styles.code}>404</p>
      <h1 className={styles.title}>
        {ko.active ? (
          KO.title
        ) : (
          <Translate id="notFound.title" description="The title of the 404 page">
            Page not found
          </Translate>
        )}
      </h1>
      <p className={styles.lead}>
        {ko.active ? (
          KO.lead
        ) : (
          <Translate
            id="notFound.lead"
            description="The single explanatory sentence on the 404 page">
            The address changed or the page was removed. Pick one below to
            carry on.
          </Translate>
        )}
      </p>

      {ko.active && (
        <p className={styles.requested}>
          {KO.requested} <code>{ko.path}</code>
        </p>
      )}

      <ul className={styles.grid}>
        {destinations.map(d => (
          <li key={d.href}>
            <Link to={d.href} className={styles.card}>
              <span className={styles.cardTitle}>{d.title}</span>
              <span className={styles.cardDesc}>{d.desc}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
