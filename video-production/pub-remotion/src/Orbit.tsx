import React from 'react';
import {AbsoluteFill, Img, staticFile, interpolate, useCurrentFrame, Easing} from 'remotion';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {iris} from '@remotion/transitions/iris';
import {Hook, End, Leak, Bg, Petals, Grain} from './Ad';
import {loadFont as li} from '@remotion/google-fonts/Italiana';
import {loadFont as lj} from '@remotion/google-fonts/Jost';
const serif = li().fontFamily, sans = lj().fontFamily;
const CHOC='#2a1210', RUBIS='#A3122A';
const clamp = {extrapolateLeft:'clamp', extrapolateRight:'clamp'} as const;
const ease = Easing.bezier(0.16,1,0.3,1);
const M = (u:string) => ({WebkitMaskImage:`url(${staticFile(u)})`, maskImage:`url(${staticFile(u)})`, WebkitMaskSize:'100% 100%', maskSize:'100% 100%'} as React.CSSProperties);

const Layer: React.FC<{z:number; children?:React.ReactNode; op?:number}> = ({z, children, op=1}) => (
  <div style={{position:'absolute', left:0, top:0, width:1000, height:1000, transform:`translateZ(${z}px)`, opacity:op, transformStyle:'preserve-3d'}}>{children}</div>
);

const Explode: React.FC = () => {
  const f = useCurrentFrame();
  const e = interpolate(f,[40,120,215,285],[0,1,1,0],{...clamp,easing:Easing.inOut(Easing.cubic)});
  const rotY = interpolate(f,[0,300],[-38,52],{...clamp,easing:Easing.inOut(Easing.quad)});
  const rotX = 6 + Math.sin(f/45)*4;
  const sc = interpolate(f,[0,300],[0.95,1.08],clamp);
  const pulse = 0.8+0.2*Math.sin(f/7);
  const lab = (a:number,b:number)=>interpolate(f,[a,a+18,b,b+14],[0,1,1,0],{...clamp,easing:ease});
  const Label: React.FC<{t:string; s:string; y:number; a:number; b:number}> = ({t,s,y,a,b}) => (
    <div style={{position:'absolute', right:70, top:y, textAlign:'right', opacity:lab(a,b), transform:`translateX(${(1-lab(a,b))*40}px)`}}>
      <div style={{fontFamily:serif, fontSize:74, color:CHOC, lineHeight:1}}>{t}</div>
      <div style={{fontFamily:sans, fontWeight:300, fontSize:28, color:RUBIS, letterSpacing:6, marginTop:6}}>{s}</div>
      <div style={{height:3, width:200, background:RUBIS, marginTop:14, marginLeft:'auto'}}/>
    </div>
  );
  return <AbsoluteFill>
    <Bg/><Petals n={6} op={.6}/>
    <AbsoluteFill style={{perspective:2200, perspectiveOrigin:'50% 45%'}}>
      <div style={{position:'absolute', left:40, top:420, width:1000, height:1000, transformStyle:'preserve-3d', transform:`translateX(-60px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(${sc})`}}>
        {/* L0 : back lining */}
        <Layer z={-e*330}><div style={{position:'absolute', inset:0, background:'#4a2622', ...M('alpha.png')}}/></Layer>
        {/* L1 : circuit */}
        <Layer z={-e*115}><div style={{position:'absolute', inset:0, ...M('alpha.png'), background:'repeating-linear-gradient(90deg, #e7b86a 0 3px, transparent 3px 34px), repeating-linear-gradient(0deg, #c98d4b 0 2px, transparent 2px 46px), #3b1d19', opacity:.95}}/></Layer>
        {/* L2 : LEDs */}
        <Layer z={e*115}><div style={{position:'absolute', inset:0, ...M('alpha.png'), background:`radial-gradient(circle, rgba(255,70,70,${pulse}) 0 7px, rgba(255,40,50,${.35*pulse}) 8px 15px, transparent 16px) 0 0/34px 34px, #5a1a20`}}/></Layer>
        {/* L3 : shell */}
        <Layer z={e*330}><Img src={staticFile('cut.png')} style={{position:'absolute', inset:0, width:1000, height:1000}}/></Layer>
      </div>
    </AbsoluteFill>
    <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 45%, transparent 45%, rgba(120,50,50,.25) 100%)'}}/>
    <Label t="Doux sur la peau" s="SILICONE SOUPLE" y={300} a={70} b={120}/>
    <Label t="Une lumière rubis" s="POUR UN TEINT REPOSÉ" y={300} a={120} b={170}/>
    <Label t="Léger à porter" s="10 MINUTES PAR JOUR" y={300} a={170} b={215}/>
    <AbsoluteFill style={{justifyContent:'flex-end', alignItems:'center', paddingBottom:160}}>
      <div style={{fontFamily:serif, fontSize:92, color:CHOC, opacity:interpolate(f,[238,262],[0,1],{...clamp,easing:ease})}}>Éclat Rubis</div>
    </AbsoluteFill>
  </AbsoluteFill>;
};

export const Orbit: React.FC = () => (
  <AbsoluteFill style={{background:CHOC}}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={100}><Hook/></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={iris({width:1080,height:1920})} timing={linearTiming({durationInFrames:28})}/>
      <TransitionSeries.Sequence durationInFrames={300}><Explode/></TransitionSeries.Sequence>
      <TransitionSeries.Overlay durationInFrames={26}><Leak seed={3}/></TransitionSeries.Overlay>
      <TransitionSeries.Sequence durationInFrames={190}><End/></TransitionSeries.Sequence>
    </TransitionSeries>
    <Grain/>
  </AbsoluteFill>
);
