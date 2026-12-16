import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docs: [
    'intro',
    {
      type: 'category',
      label: 'Benchmark',
      collapsed: false,
      items: ['how-it-works', 'methodology', 'scoring', 'fixtures', 'tools', 'rounds'],
    },
    {
      type: 'category',
      label: 'Participate',
      collapsed: false,
      items: ['evaluate', 'submit', 'contributing'],
    },
    {
      type: 'category',
      label: 'Project',
      collapsed: false,
      items: ['roadmap', 'about'],
    },
  ],
};

export default sidebars;
