/**
 * SCA Bench home page.
 */

import React from 'react';

import Head from '@docusaurus/Head';
import {translate} from '@docusaurus/Translate';
import Layout from '@theme/Layout';

import Home from '../components/Home';

const Index = () => {
  const title = translate({
    id: 'homepage.meta.title',
    message: 'SCA Bench: a ground-truth benchmark for Software Composition Analysis (SCA) tools',
  });
  return (
    <Layout
      description={translate({
        id: 'homepage.meta.description',
        message:
          'A neutral benchmark that measures the accuracy of Software Composition Analysis (SCA) tools against ground truth derived from the actual build, with a public leaderboard.',
      })}
      wrapperClassName="homepage">
      <Head>
        <title>{title}</title>
        <meta property="og:title" content={title} />
        <meta property="twitter:title" content={title} />
      </Head>
      <Home />
    </Layout>
  );
};

export default Index;
