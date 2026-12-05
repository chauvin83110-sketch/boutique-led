import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {MARTINE, CLAIRE} from './Blocky';

type Look = typeof MARTINE;
const cl = {extrapolateLeft:'clamp', extrapolateRight:'clamp'} as const;
const B: React.FC<{p:[number,number,number]; s:[number,number,number]; c:string; r?:[number,number,number]; e?:number}> = ({p,s,c,r=[0,0,0],e=0}) =>
  <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={s}/><meshStandardMaterial color={c} roughness={0.7} emissive={c} emissiveIntensity={e}/></mesh>;

type Pose = {hold?:number; x:number; z:number; ry:number; walk:number; armL:number; armR:number; armRz?:number; jump:number; open:number; blink:number; headY:number; headX:number; bob:number; maskOn?:number};

const Char: React.FC<{L:Look; p:Pose}> = ({L,p}) => {
  const sw = Math.sin(p.walk);
  return <group position={[p.x, p.jump+p.bob, p.z]} rotation={[0,p.ry,0]}>
    <group position={[-0.26,1.1,0]} rotation={[sw*0.7,0,0]}><B p={[0,-0.55,0]} s={[0.42,1.1,0.45]} c={L.pants}/><B p={[0,-1.08,0.06]} s={[0.44,0.14,0.58]} c="#1b1414"/></group>
    <group position={[0.26,1.1,0]} rotation={[-sw*0.7,0,0]}><B p={[0,-0.55,0]} s={[0.42,1.1,0.45]} c={L.pants}/><B p={[0,-1.08,0.06]} s={[0.44,0.14,0.58]} c="#1b1414"/></group>
    <B p={[0,1.7,0]} s={[1.05,1.2,0.55]} c={L.top}/>
    <group position={[-0.72,2.2,0]} rotation={[p.armL,0,-0.08]}><B p={[0,-0.55,0]} s={[0.36,1.1,0.4]} c={L.top}/><B p={[0,-1.15,0]} s={[0.32,0.2,0.36]} c={L.skin}/></group>
    <group position={[0.72,2.2,0]} rotation={[p.armR,0,0.08+(p.armRz??0)]}><B p={[0,-0.55,0]} s={[0.36,1.1,0.4]} c={L.top}/><B p={[0,-1.15,0]} s={[0.32,0.2,0.36]} c={L.skin}/></group>
    {(p.hold??0)>0 && <group position={[0.75,2.75,0.75]} rotation={[0,-0.3,0]} scale={0.85*(p.hold??0)}><SunglorMask glow={0.4}/></group>}
    <group position={[0,2.75,0]} rotation={[p.headX,p.headY,0]}>
      <B p={[0,0.42,0]} s={[0.95,0.95,0.9]} c={L.skin}/>
      <B p={[0,0.93,-0.02]} s={[1.05,0.18,1.0]} c={L.hair}/>
      <B p={[0,0.55,-0.5]} s={[1.05,0.95,0.14]} c={L.hair}/>
      {L.long ? <><B p={[-0.53,0.3,0]} s={[0.14,1.15,0.95]} c={L.hair}/><B p={[0.53,0.3,0]} s={[0.14,1.15,0.95]} c={L.hair}/><B p={[0,0.85,0.42]} s={[1.0,0.18,0.12]} c={L.hair}/></>
              : <><B p={[-0.53,0.65,0]} s={[0.12,0.45,0.95]} c={L.hair}/><B p={[0.53,0.65,0]} s={[0.12,0.45,0.95]} c={L.hair}/></>}
      <B p={[-0.2,0.52,0.46]} s={[0.13,0.16*(1-p.blink)+0.02,0.03]} c="#1a1212"/>
      <B p={[0.2,0.52,0.46]} s={[0.13,0.16*(1-p.blink)+0.02,0.03]} c="#1a1212"/>
      {L.glasses && <><B p={[-0.2,0.52,0.47]} s={[0.28,0.26,0.01]} c="#3a2a22"/><B p={[0.2,0.52,0.47]} s={[0.28,0.26,0.01]} c="#3a2a22"/><B p={[-0.2,0.52,0.475]} s={[0.22,0.2,0.01]} c={L.skin}/><B p={[0.2,0.52,0.475]} s={[0.22,0.2,0.01]} c={L.skin}/>
        <B p={[-0.2,0.52,0.48]} s={[0.13,0.16*(1-p.blink)+0.02,0.01]} c="#1a1212"/><B p={[0.2,0.52,0.48]} s={[0.13,0.16*(1-p.blink)+0.02,0.01]} c="#1a1212"/></>}
      <B p={[-0.3,0.32,0.455]} s={[0.14,0.07,0.02]} c="#e88a8a"/><B p={[0.3,0.32,0.455]} s={[0.14,0.07,0.02]} c="#e88a8a"/>
      <B p={[0,0.22-p.open*0.05,0.46]} s={[0.26-p.open*0.06,0.04+p.open*0.16,0.03]} c="#5a1a22"/>
      {(p.maskOn??0)>0 && <group position={[0,0.42,0.5+0.7*(1-(p.maskOn??0))]}><SunglorMask glow={p.maskOn??0}/></group>}
    </group>
  </group>;
};

const Room: React.FC<{glow:number}> = ({glow}) => <>
  <B p={[0,-0.05,0]} s={[16,0.1,12]} c="#e9cfc8"/>
  <B p={[0,4,-3]} s={[16,8.2,0.1]} c="#f3dcd6"/>
  <B p={[0,0.45,-2.2]} s={[5,0.9,1.2]} c="#a5566a"/><B p={[0,1.2,-2.7]} s={[5,1.0,0.3]} c="#a5566a"/>
  <B p={[-2.3,0.75,-2.2]} s={[0.4,0.6,1.2]} c="#8e4458"/><B p={[2.3,0.75,-2.2]} s={[0.4,0.6,1.2]} c="#8e4458"/>
  <B p={[2.6,4.3,-2.93]} s={[1.3,1.0,0.05]} c="#2a1210"/><B p={[2.6,4.3,-2.9]} s={[1.1,0.8,0.05]} c="#f7b7b7"/>
  <B p={[-4,1.6,-2]} s={[0.12,3.2,0.12]} c="#2a1210"/><B p={[-4,3.3,-2]} s={[0.8,0.6,0.8]} c="#ffd9c7" e={0.5}/>
  <B p={[4.4,0.4,-2]} s={[0.6,0.8,0.6]} c="#c2703d"/><B p={[4.4,1.2,-2]} s={[0.9,0.9,0.9]} c="#5f8a5a"/><B p={[4.4,1.9,-2]} s={[0.5,0.5,0.5]} c="#6e9e68"/>
  <B p={[0,0.03,0.6]} s={[4.5,0.04,3]} c="#d7a9a4"/>
  <pointLight position={[0,3.4,1]} intensity={glow*8} color="#ff2a3c" distance={6}/>
</>;


import * as THREE from 'three';
import {useMemo} from 'react';
// Masque fidèle au Sunglor : silicone noir, motif géométrique gris, yeux en amande, pont du nez, fente bouche, sangle, câble + télécommande
const useMaskTex = () => useMemo(() => {
  const W=512,H=560; const c=document.createElement('canvas'); c.width=W; c.height=H; const g=c.getContext('2d')!;
  g.clearRect(0,0,W,H);
  // forme : front large arrondi, joues, menton
  g.fillStyle='#1d1a1a'; g.beginPath();
  g.moveTo(40,90); g.quadraticCurveTo(256,-20,472,90); g.lineTo(480,330); g.quadraticCurveTo(470,470,330,540); g.lineTo(182,540); g.quadraticCurveTo(42,470,32,330); g.closePath(); g.fill();
  // motif étoiles/losanges
  g.save(); g.clip(); g.strokeStyle='#4a4543'; g.lineWidth=3; const k=46;
  for(let r=-1;r<H/k*1.2+2;r++) for(let q=-1;q<W/k+2;q++){ const x=q*k+(r%2)*k/2, y=r*k*0.866; for(let i=0;i<3;i++){const a=i*Math.PI/3+Math.PI/6; g.beginPath(); g.moveTo(x,y); g.lineTo(x+Math.cos(a)*k*0.55,y+Math.sin(a)*k*0.55); g.stroke();}}
  g.restore();
  // trous
  g.globalCompositeOperation='destination-out';
  const eye=(x:number)=>{g.beginPath(); g.ellipse(x,250,62,30,0,0,Math.PI*2); g.fill();};
  eye(160); eye(352);
  g.beginPath(); g.ellipse(256,420,74,28,0,0,Math.PI*2); g.fill();   // bouche
  g.fillRect(232,330,48,26); // narines sous le nez
  const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace;
  const c2=document.createElement('canvas'); c2.width=W; c2.height=H; const h=c2.getContext('2d')!;
  h.fillStyle='#000'; h.fillRect(0,0,W,H); h.fillStyle='#fff'; h.beginPath();
  h.moveTo(60,100); h.quadraticCurveTo(256,0,452,100); h.lineTo(460,330); h.quadraticCurveTo(450,455,325,520); h.lineTo(187,520); h.quadraticCurveTo(62,455,52,330); h.closePath(); h.fill();
  const a=new THREE.CanvasTexture(c2);
  return {t,a};
},[]);

export const SunglorMask: React.FC<{glow:number; cable?:boolean}> = ({glow, cable=true}) => {
  const {t:tex, a:shape} = useMaskTex();
  return <group>
    {/* lueur rouge derrière les trous */}
    <mesh position={[0,0,-0.01]}><planeGeometry args={[1.02,1.12]}/><meshStandardMaterial alphaMap={shape} alphaTest={0.5} transparent color="#300408" emissive="#ff1a30" emissiveIntensity={0.2+glow*2.2}/></mesh>
    {/* coque */}
    <mesh position={[0,0,0.02]}><boxGeometry args={[1.02,1.12,0.05]}/><meshStandardMaterial map={tex} transparent alphaTest={0.5} roughness={0.85} color="#ffffff"/></mesh>
    {/* pont du nez */}
    <B p={[0,-0.05,0.09]} s={[0.16,0.34,0.14]} c="#1d1a1a"/>
    {/* sangle */}
    <B p={[-0.56,0.1,-0.4]} s={[0.06,0.16,0.85]} c="#141212"/><B p={[0.56,0.1,-0.4]} s={[0.06,0.16,0.85]} c="#141212"/><B p={[0,0.1,-0.84]} s={[1.18,0.16,0.06]} c="#141212"/>
    {/* câble + télécommande */}
    {cable && <><B p={[-0.38,-0.62,0.02]} s={[0.05,0.2,0.05]} c="#111"/><B p={[-0.5,-0.95,0.12]} s={[0.05,0.6,0.05]} c="#111" r={[0.3,0,0.4]}/>
      <group position={[-0.72,-1.3,0.25]}><B p={[0,0,0]} s={[0.34,0.13,0.08]} c="#151313"/>
        {[0,1,2,3].map(i=><B key={i} p={[-0.11+i*0.075,0,0.045]} s={[0.045,0.045,0.01]} c={i===1?'#ff3b4e':'#c9a96e'} e={i===1?glow*2:0.2}/>)}</group></>}
  </group>;
};

const talk = (f:number, on:boolean) => on ? (0.5+0.5*Math.sin(f*0.55))*(0.55+0.45*Math.sin(f*0.13+1)) : 0;
const blink = (f:number, o:number) => ((f+o)%97<4)?1:0;

export const BlockyAnim: React.FC = () => {
  const f = useCurrentFrame(); const {width,height} = useVideoConfig();
  const e = Easing.inOut(Easing.quad);
  // 0-60 : Martine entre en marchant depuis la gauche, Claire assise/debout qui fait coucou
  const mx = interpolate(f,[0,60],[-6,-1.2],{...cl,easing:Easing.out(Easing.quad)});
  const walking = f<60;
  const mWalk = walking ? f*0.35 : 0;
  // 60-120 Martine parle, gestes de désespoir (bras qui tombent)
  // 120-180 Claire parle, montre un masque (bras levé)
  // 180-240 Martine met le masque, ça s'allume
  // 240-300 Martine enlève le masque, saute de joie, Claire applaudit
  const mSpeak = (f>=60&&f<120) || (f>=240&&f<300);
  const cSpeak = (f>=120&&f<180);
  const maskOn = interpolate(f,[185,205,232,245],[0,1,1,0],cl);
  const jump = f>=250 ? Math.max(0,Math.sin((f-250)*0.32))*0.6 : 0;
  const despair = interpolate(f,[62,72,110,118],[0,1,1,0],cl);
  const cShow = interpolate(f,[125,140,175,182],[0,1,1,0],cl);
  const cClap = f>=250 ? Math.abs(Math.sin(f*0.6))*0.5 : 0;
  const wave = f<60 ? Math.max(0,Math.sin(f*0.3))*0.6 : 0;
  const M: Pose = {x:mx, z:0.3, ry: walking?Math.PI/2*0.9:0.35, walk:mWalk, bob: walking?Math.abs(Math.sin(mWalk))*0.12:Math.sin(f/14)*0.02,
    armL: walking?-Math.sin(mWalk)*0.6 : (f>=250? -2.6 : -despair*0.3 + Math.sin(f/9)*0.08*(mSpeak?1:0)),
    armR: walking?Math.sin(mWalk)*0.6 : (f>=250? -2.6 : -despair*0.3 - Math.sin(f/8)*0.15*(mSpeak?1:0)),
    jump, open: talk(f,mSpeak), blink: blink(f,0), headY: cSpeak? 0.35:0, headX: despair*0.25 - (f>=250?0.15:0), maskOn};
  const C: Pose = {x:1.2, z:0.3, ry:-0.35 + (f<60? 0.3:0), walk:0, bob:Math.sin(f/13)*0.02, jump: f>=255?Math.max(0,Math.sin((f-255)*0.32))*0.3:0,
    hold: cShow, armL: f>=250? -1.3-cClap : -cShow*0.2, armR: f>=250? -1.3-cClap : -(wave*2.6) - cShow*1.4, armRz: f>=250? -0.6 : wave*0.8,
    open: talk(f,cSpeak) + (f<45? talk(f,true)*0.6:0), blink: blink(f,40), headY: mSpeak? -0.35:0, headX: Math.sin(f/20)*0.04};
  // camera: cuts every ~2 s with moves
  const shot = Math.floor(f/60);
  const local = (f%60)/60;
  const cams: [number,number,number,number,number,number][] = [
    [interpolate(local,[0,1],[-2.5,0]), 3.6, 17, interpolate(local,[0,1],[-2.2,0]), 2.2, 0],   // wide dolly
    [-1.2+interpolate(local,[0,1],[0.6,-0.2]), 3.6, 5.5, -1.2, 3.2, 0], // close Martine
    [1.2+interpolate(local,[0,1],[-0.6,0.2]), 3.6, 5.5, 1.2, 3.2, 0],   // close Claire
    [-1.2, 3.5, interpolate(local,[0,1],[5,3.6]), -1.2, 3.2, 0],        // push-in mask
    [Math.sin(local*1.6-0.8)*12, 3.4, Math.cos(local*1.6-0.8)*13, 0, 2.4, 0], // orbit celebration
  ];
  const c = cams[Math.min(shot,4)];
  const glow = maskOn*(0.9+0.1*Math.sin(f/5));
  return <AbsoluteFill style={{background:'#f3dcd6'}}>
    <ThreeCanvas width={width} height={height} shadows camera={{position:[c[0],c[1],c[2]], fov:34}} onCreated={undefined}>
      <CamLook x={c[0]} y={c[1]} z={c[2]} tx={c[3]} ty={c[4]} tz={c[5]}/>
      <ambientLight intensity={0.85} color="#ffe9e6"/>
      <directionalLight position={[3,7,6]} intensity={2.1} castShadow shadow-mapSize={[2048,2048]} color="#fff3ee"/>
      <directionalLight position={[-5,3,2]} intensity={0.7} color="#ffb4bc"/>
      <Room glow={glow}/>
      <Char L={MARTINE} p={M}/>
      <Char L={CLAIRE} p={C}/>
    </ThreeCanvas>
  </AbsoluteFill>;
};

import {useThree} from '@react-three/fiber';
const CamLook: React.FC<{x:number;y:number;z:number;tx:number;ty:number;tz:number}> = ({x,y,z,tx,ty,tz}) => {
  const {camera} = useThree();
  camera.position.set(x,y,z); camera.lookAt(tx,ty,tz); camera.updateProjectionMatrix();
  return null;
};
