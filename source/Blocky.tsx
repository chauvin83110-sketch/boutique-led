import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';

type Look = {skin:string; hair:string; top:string; pants:string; long:boolean; glasses?:boolean};
export const MARTINE: Look = {skin:'#f1c6a8', hair:'#7a4a2e', top:'#b8335a', pants:'#3b2a35', long:true};
export const CLAIRE: Look = {skin:'#c98d66', hair:'#1f1614', top:'#e0a63c', pants:'#2d3550', long:false, glasses:true};

const B: React.FC<{p:[number,number,number]; s:[number,number,number]; c:string; r?:[number,number,number]; e?:number}> = ({p,s,c,r=[0,0,0],e=0}) =>
  <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={s}/><meshStandardMaterial color={c} roughness={0.75} emissive={c} emissiveIntensity={e}/></mesh>;

// open: 0..1 mouth opening ; blink: 0..1 ; wave: arm angle ; look: head yaw (rad)
export const BlockyChar: React.FC<{look:Look; x:number; ry?:number; open:number; blink:number; wave?:number; nod?:number; look2?:number}> = ({look, x, ry=0, open, blink, wave=0, nod=0, look2=0}) => {
  const L = look;
  return <group position={[x,0,0]} rotation={[0,ry,0]}>
    {/* legs */}
    <B p={[-0.26,0.55,0]} s={[0.42,1.1,0.45]} c={L.pants}/>
    <B p={[0.26,0.55,0]} s={[0.42,1.1,0.45]} c={L.pants}/>
    {/* torso */}
    <B p={[0,1.7,0]} s={[1.05,1.2,0.55]} c={L.top}/>
    {/* arms */}
    <group position={[-0.72,2.2,0]} rotation={[0,0,-0.08]}><B p={[0,-0.55,0]} s={[0.36,1.1,0.4]} c={L.top}/><B p={[0,-1.15,0]} s={[0.32,0.2,0.36]} c={L.skin}/></group>
    <group position={[0.72,2.2,0]} rotation={[wave*0.6,0,0.08+wave*2.2]}><B p={[0,-0.55,0]} s={[0.36,1.1,0.4]} c={L.top}/><B p={[0,-1.15,0]} s={[0.32,0.2,0.36]} c={L.skin}/></group>
    {/* head */}
    <group position={[0,2.75,0]} rotation={[nod,look2,0]}>
      <B p={[0,0.42,0]} s={[0.95,0.95,0.9]} c={L.skin}/>
      {/* hair */}
      <B p={[0,0.93,-0.02]} s={[1.05,0.18,1.0]} c={L.hair}/>
      <B p={[0,0.55,-0.5]} s={[1.05,0.95,0.14]} c={L.hair}/>
      {L.long ? <><B p={[-0.53,0.3,0]} s={[0.14,1.15,0.95]} c={L.hair}/><B p={[0.53,0.3,0]} s={[0.14,1.15,0.95]} c={L.hair}/><B p={[0,0.85,0.42]} s={[1.0,0.18,0.12]} c={L.hair}/></>
              : <><B p={[-0.53,0.65,0]} s={[0.12,0.45,0.95]} c={L.hair}/><B p={[0.53,0.65,0]} s={[0.12,0.45,0.95]} c={L.hair}/></>}
      {/* eyes */}
      <B p={[-0.2,0.52,0.46]} s={[0.13,0.16*(1-blink)+0.02,0.03]} c="#1a1212"/>
      <B p={[0.2,0.52,0.46]} s={[0.13,0.16*(1-blink)+0.02,0.03]} c="#1a1212"/>
      {L.glasses && <><B p={[-0.2,0.52,0.47]} s={[0.26,0.24,0.01]} c="#3a2a22"/><B p={[0.2,0.52,0.47]} s={[0.26,0.24,0.01]} c="#3a2a22"/><B p={[-0.2,0.52,0.475]} s={[0.2,0.18,0.01]} c={L.skin}/><B p={[0.2,0.52,0.475]} s={[0.2,0.18,0.01]} c={L.skin}/>
        <B p={[-0.2,0.52,0.48]} s={[0.13,0.16*(1-blink)+0.02,0.01]} c="#1a1212"/><B p={[0.2,0.52,0.48]} s={[0.13,0.16*(1-blink)+0.02,0.01]} c="#1a1212"/></>}
      {/* cheeks */}
      <B p={[-0.3,0.32,0.455]} s={[0.14,0.07,0.02]} c="#e88a8a"/>
      <B p={[0.3,0.32,0.455]} s={[0.14,0.07,0.02]} c="#e88a8a"/>
      {/* mouth */}
      <B p={[0,0.22-open*0.05,0.46]} s={[0.26-open*0.06,0.04+open*0.16,0.03]} c="#5a1a22"/>
    </group>
  </group>;
};

const Room: React.FC = () => <>
  <B p={[0,-0.05,0]} s={[14,0.1,10]} c="#e9cfc8"/>
  <B p={[0,4,-3]} s={[14,8.2,0.1]} c="#f3dcd6"/>
  {/* sofa */}
  <B p={[0,0.45,-2.2]} s={[5,0.9,1.2]} c="#a5566a"/><B p={[0,1.2,-2.7]} s={[5,1.0,0.3]} c="#a5566a"/>
  {/* frame */}
  <B p={[2.6,4.3,-2.93]} s={[1.3,1.0,0.05]} c="#2a1210"/><B p={[2.6,4.3,-2.9]} s={[1.1,0.8,0.05]} c="#f7b7b7"/>
  {/* lamp */}
  <B p={[-3.4,1.6,-2]} s={[0.12,3.2,0.12]} c="#2a1210"/><B p={[-3.4,3.3,-2]} s={[0.8,0.6,0.8]} c="#ffd9c7" e={0.5}/>
  {/* plant */}
  <B p={[4,0.4,-2]} s={[0.6,0.8,0.6]} c="#c2703d"/><B p={[4,1.2,-2]} s={[0.9,0.9,0.9]} c="#5f8a5a"/>
</>;

export const BlockyTest: React.FC = () => {
  const f = useCurrentFrame(); const {width,height,fps} = useVideoConfig();
  const t = f/fps;
  const speakerA = Math.floor(t/2)%2===0;
  const talk = (on:boolean) => on ? (0.5+0.5*Math.sin(f*0.55))*0.8*(0.6+0.4*Math.sin(f*0.13)) : 0;
  const blink = (off:number) => ((f+off)%95<4)?1:0;
  const camX = interpolate(f,[0,300],[-0.4,0.4]);
  return <AbsoluteFill style={{background:'#f3dcd6'}}>
    <ThreeCanvas width={width} height={height} shadows camera={{position:[camX,3.2,12.5], fov:34, rotation:[-0.04,0,0]}}>
      <ambientLight intensity={0.8} color="#ffe9e6"/>
      <directionalLight position={[3,6,5]} intensity={2.2} castShadow color="#fff3ee"/>
      <directionalLight position={[-4,3,2]} intensity={0.7} color="#ffb4bc"/>
      <Room/>
      <BlockyChar look={MARTINE} x={-1.05} ry={0.35} open={talk(speakerA)} blink={blink(0)} look2={speakerA?0:0.25} nod={speakerA?Math.sin(f/6)*0.04:0}/>
      <BlockyChar look={CLAIRE} x={1.05} ry={-0.35} open={talk(!speakerA)} blink={blink(40)} wave={!speakerA?Math.max(0,Math.sin(f/8))*0.5:0} look2={!speakerA?0:-0.25}/>
    </ThreeCanvas>
  </AbsoluteFill>;
};
