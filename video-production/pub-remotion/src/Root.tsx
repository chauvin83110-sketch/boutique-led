import React from 'react';
import {Composition} from 'remotion';
import {Ad} from './Ad';
import {Orbit} from './Orbit';
export const Root: React.FC = () => <>
  <Composition id="Ad" component={Ad} durationInFrames={618} fps={30} width={1080} height={1920} />
  <Composition id="Orbit" component={Orbit} durationInFrames={562} fps={30} width={1080} height={1920} />
</>;
