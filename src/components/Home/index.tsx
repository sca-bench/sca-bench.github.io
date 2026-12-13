/**
 * SCA Bench home page. Section structure follows the Trusted OSS home page
 * (MIT, see NOTICE).
 */

import React from 'react';

import Hero from './Hero';
import Scoring from './Scoring';
import Why from './Why';
import Showcase from './Showcase';
import Tools from './Tools';
import Roadmap from './Roadmap';
import FinalCTA from './FinalCTA';

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <Scoring />
        <Roadmap />
        <Why />
        <Tools />
        <Showcase />
        <FinalCTA />
      </main>
    </>
  );
}
