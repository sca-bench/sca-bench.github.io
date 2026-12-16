/**
 * sca-bench.github.io: SCA Bench project website
 * Code: Apache-2.0. Documentation: CC BY 4.0. SCA Bench Contributors.
 * The design layer is derived from the Trusted OSS website (MIT); see NOTICE.
 */

import fs from 'node:fs';
import path from 'node:path';

import type * as PluginContentDocs from '@docusaurus/plugin-content-docs';
import type * as Preset from '@docusaurus/preset-classic';
import type {Config} from '@docusaurus/types';

import {themes as prismThemes} from 'prism-react-renderer';

const copyright = 'Code Apache-2.0, documentation CC BY 4.0. SCA Bench Contributors';

const REPO = 'https://github.com/sca-bench/sca-benchmark';
const SITE_REPO = 'https://github.com/sca-bench/sca-bench.github.io';

// Docusaurus builds each locale separately and sets this per build.
const currentLocale = process.env.DOCUSAURUS_CURRENT_LOCALE ?? 'en';

// The leaderboard is a static bundle that the benchmark repository generates
// (scripts/build-leaderboard.sh writes it to static/leaderboard/). It is not a
// Docusaurus route, so links to it are plain anchors that bypass the router and
// the broken link checker. A Korean leaderboard exists only once the benchmark
// repository ships one under leaderboard/ko/; until then Korean pages fall
// back to the single leaderboard.
const hasKoreanLeaderboard = fs.existsSync(
  path.join(__dirname, 'static', 'leaderboard', 'ko', 'index.html'),
);
const leaderboardHref =
  currentLocale === 'ko' && hasKoreanLeaderboard
    ? '/leaderboard/ko/'
    : '/leaderboard/';

const labels =
  currentLocale === 'ko'
    ? {
        leaderboard: '리더보드',
      }
    : {
        leaderboard: 'Leaderboard',
      };

const navLink = (href: string, label: string) =>
  `<a class="navbar__item navbar__link" href="${href}">${label}</a>`;
const footerLink = (href: string, label: string) =>
  `<a class="footer__link-item" href="${href}">${label}</a>`;

const config: Config = {
  future: {
    v4: true,
    experimental_faster: (process.env.DOCUSAURUS_FASTER ?? 'true') === 'true',
  },

  title: 'SCA Bench',
  tagline: 'A neutral, ground-truth benchmark for Software Composition Analysis (SCA) tools',
  organizationName: 'sca-bench',
  projectName: 'sca-bench.github.io',
  url: 'https://sca-bench.github.io',
  baseUrl: '/',
  clientModules: [
    './modules/jumpToFragment.ts',
    './modules/fonts.ts',
    './modules/a11y.ts',
  ],
  trailingSlash: false,
  favicon: 'img/favicon.svg',
  titleDelimiter: '·',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ko'],
    localeConfigs: {
      en: {label: 'English', htmlLang: 'en'},
      ko: {label: '한국어', htmlLang: 'ko'},
    },
  },
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },
  customFields: {
    leaderboardHref,
    repoUrl: REPO,
  },
  headTags: [
    {
      tagName: 'script',
      attributes: {
        type: 'application/ld+json',
      },
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org/',
        '@type': 'WebSite',
        '@id':
          currentLocale === 'ko'
            ? 'https://sca-bench.github.io/ko/'
            : 'https://sca-bench.github.io/',
        url:
          currentLocale === 'ko'
            ? 'https://sca-bench.github.io/ko/'
            : 'https://sca-bench.github.io/',
        name: 'SCA Bench',
        description:
          currentLocale === 'ko'
            ? '실제 빌드 결과에서 도출한 정답 데이터로 SCA 도구의 정확도를 측정하는 중립 벤치마크'
            : 'A neutral benchmark that measures SCA tool accuracy against ground truth derived from the actual build',
        inLanguage: currentLocale,
      }),
    },
  ],
  presets: [
    [
      '@docusaurus/preset-classic',
      {
        docs: {
          path: 'docs',
          routeBasePath: 'docs',
          sidebarPath: require.resolve('./sidebars'),
          breadcrumbs: true,
          showLastUpdateAuthor: false,
          showLastUpdateTime: false,
          editUrl: ({locale, docPath}) =>
            locale === 'en'
              ? `${SITE_REPO}/edit/main/docs/${docPath}`
              : `${SITE_REPO}/edit/main/i18n/${locale}/docusaurus-plugin-content-docs/current/${docPath}`,
        } satisfies PluginContentDocs.Options,
        blog: false,
        theme: {
          customCss: [require.resolve('./src/css/customTheme.scss')],
        },
      } satisfies Preset.Options,
    ],
  ],
  plugins: [
    'docusaurus-plugin-sass',
    // Home page ranking of the latest round. scripts/build-leaderboard.sh writes
    // the JSON from the benchmark results; without it the ranking is omitted.
    function latestRoundPlugin() {
      return {
        name: 'latest-round',
        async loadContent() {
          const file = path.join(__dirname, 'src', 'data', 'latest-round.json');
          return fs.existsSync(file)
            ? JSON.parse(fs.readFileSync(file, 'utf8'))
            : null;
        },
        async contentLoaded({content, actions}) {
          actions.setGlobalData({round: content});
        },
      };
    },
  ],
  themeConfig: {
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    prism: {
      defaultLanguage: 'bash',
      theme: prismThemes.github,
      darkTheme: prismThemes.vsDark,
      additionalLanguages: ['diff', 'bash', 'json', 'yaml'],
    },
    navbar: {
      title: 'SCA Bench',
      logo: {
        src: 'img/header_logo.svg',
        width: 32,
        height: 32,
        alt: '',
      },
      items: [
        {
          // A plain link instead of type docSidebar: the sidebar item would also
          // be active on Methodology and Submit, which have their own items.
          to: '/docs',
          label: 'Docs',
          position: 'left',
          activeBaseRegex: '^/(ko/)?docs(/(?!(methodology|submit)(/|$))|$)',
        },
        {
          type: 'html',
          position: 'left',
          className: 'navbar-html-item',
          value: navLink(leaderboardHref, labels.leaderboard),
        },
        {
          to: '/docs/methodology',
          label: 'Methodology',
          position: 'left',
        },
        {
          to: '/docs/evaluate',
          label: 'Evaluate your tool',
          position: 'left',
        },
        {
          to: '/docs/submit',
          label: 'Submit your tool',
          position: 'left',
        },
        {
          type: 'localeDropdown',
          position: 'right',
        },
        {
          href: REPO,
          'aria-label': 'GitHub repository',
          position: 'right',
          className: 'navbar-github-link',
        },
      ],
    },
    footer: {
      style: 'light',
      links: [
        {
          title: 'Benchmark',
          items: [
            {html: footerLink(leaderboardHref, labels.leaderboard)},
            {label: 'Methodology', to: '/docs/methodology'},
            {label: 'Fixtures', to: '/docs/fixtures'},
            {label: 'Rounds', to: '/docs/rounds'},
          ],
        },
        {
          title: 'Participate',
          items: [
            {label: 'Evaluate your tool', to: '/docs/evaluate'},
            {label: 'Submit your tool', to: '/docs/submit'},
            {label: 'Contributing', to: '/docs/contributing'},
            {label: 'Tools and tracks', to: '/docs/tools'},
          ],
        },
        {
          title: 'Project',
          items: [
            {label: 'About', to: '/docs/about'},
            {label: 'GitHub', href: 'https://github.com/sca-bench'},
            {label: 'sca-benchmark', href: REPO},
          ],
        },
      ],
      copyright,
    },
    metadata: [{name: 'twitter:card', content: 'summary'}],
  } satisfies Preset.ThemeConfig,
};

export default config;
