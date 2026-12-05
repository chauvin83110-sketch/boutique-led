import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {MaskScene} from './Mask3D';
import {Bg, Grain, Petals} from './Ad';
const clamp = {extrapolateLeft:'clamp', extrapolateRight:'clamp'} as const;
const Dark: React.FC = () => <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 45%, #5a1a1e 0%, #2a1210 60%, #160807 100%)'}}/>;
const Shadow: React.FC = () => <div style={{position:'absolute', left:'50%', top:1230, width:640, height:90, marginLeft:-320, borderRadius:'50%', background:'radial-gradient(ellipse, rgba(70,20,25,.45), transparent 70%)'}}/>;
export const Clip: React.FC<{v:number}> = ({v}) => {
  const f = useCurrentFrame();
  const io = Easing.inOut(Easing.sin);
  let el: React.ReactNode;
  if (v===1) el = <><Bg/><Shadow/><MaskScene rotY={interpolate(f,[0,150],[-40,320],{...clamp,easing:io})} tilt={2} zoom={0.8} panY={0.05} glow={interpolate(f,[40,80],[0,1],clamp)} frame={f}/></>;
  else if (v===2) el = <><Bg/><MaskScene rotY={interpolate(f,[0,150],[25,-20],{...clamp,easing:io})} tilt={4} zoom={interpolate(f,[0,150],[3.2,4.4],clamp)} panY={0.15} glow={0.95+0.05*Math.sin(f/7)} frame={f+300} petals={10}/></>;
  else if (v===3) el = <><Dark/><MaskScene rotY={0} tilt={3} zoom={interpolate(f,[0,150],[1.2,2.2],clamp)} panY={0.05} glow={interpolate(f,[30,75],[0,1],{...clamp,easing:Easing.out(Easing.quad)})*(0.9+0.1*Math.sin(f/8))} frame={f}/></>;
  else if (v===4) el = <><Bg/><Shadow/><MaskScene rotY={interpolate(f,[0,150],[-8,8],{...clamp,easing:io})} tilt={2} zoom={interpolate(f,[0,150],[0.6,2.0],{...clamp,easing:Easing.out(Easing.quad)})} panY={0.05} glow={0.85+0.15*Math.sin(f/10)} frame={f}/></>;
  else if (v===5) el = <><Bg/><Petals n={14}/><MaskScene rotY={interpolate(f,[0,150],[60,25],{...clamp,easing:io})} tilt={6} zoom={1.3} panY={0.05} glow={1} frame={f+150} petals={14}/></>;
  else el = <><Dark/><MaskScene rotY={interpolate(f,[0,150],[0,360],clamp)} tilt={3} zoom={1.0} panY={0.05} glow={0.95+0.05*Math.sin(f/6)} frame={f}/></>;
  return <AbsoluteFill style={{background:'#2a1210'}}>{el}<Grain/></AbsoluteFill>;
};
