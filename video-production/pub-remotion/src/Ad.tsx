import React from 'react';
import {TransitionSeries, linearTiming} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {iris} from '@remotion/transitions/iris';
import {lightLeak} from '@remotion/effects/light-leak';
import {Solid} from 'remotion';
import {AbsoluteFill, Img, staticFile, interpolate, spring, useCurrentFrame, useVideoConfig, Easing, Sequence, random} from 'remotion';
import {loadFont as loadItaliana} from '@remotion/google-fonts/Italiana';
import {loadFont as loadJost} from '@remotion/google-fonts/Jost';
const {fontFamily: serif} = loadItaliana();
const {fontFamily: sans} = loadJost();
export const RUBIS='#A3122A', CHOC='#2a1210', ROSE='#F7DEDA';
export const ease = Easing.bezier(0.16,1,0.3,1);
export const clamp = {extrapolateLeft:'clamp', extrapolateRight:'clamp'} as const;

const Word: React.FC<{t:string; at:number; size?:number; color?:string; style?:React.CSSProperties}> = ({t, at, size=120, color='#fff', style}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at+22], [0,1], {...clamp, easing: ease});
  return <span style={{display:'inline-block', overflow:'hidden', verticalAlign:'bottom', ...style}}>
    <span style={{display:'inline-block', transform:`translateY(${(1-p)*110}%)`, opacity:p, fontFamily:serif, fontSize:size, color, lineHeight:1.05, letterSpacing:2}}>{t}</span>
  </span>;
};

export const Petals: React.FC<{n?:number; op?:number}> = ({n=14, op=1}) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{pointerEvents:'none', opacity:op}}>
    {Array.from({length:n}).map((_,i)=>{
      const x0 = random('x'+i)*1080, sp = 0.6+random('s'+i)*1.4, ph = random('p'+i)*400, sz = 14+random('z'+i)*20;
      const y = ((f*sp*2.2 + ph*5) % 2300) - 200;
      const x = x0 + Math.sin((f+ph)/38)*70;
      const rot = f*sp*1.3 + ph*40;
      return <div key={i} style={{position:'absolute', left:x, top:y, width:sz, height:sz*1.5, borderRadius:'60% 40% 60% 40%', background:`linear-gradient(135deg,#fff3f1,#f2b8b8)`, opacity:.35+random('o'+i)*.3, transform:`rotate(${rot}deg) rotateX(${f*3+ph}deg)`, filter:'blur(0.6px)'}}/>;
    })}
  </AbsoluteFill>;
};

export const Grain: React.FC = () => <AbsoluteFill style={{opacity:.07, mixBlendMode:'overlay', backgroundImage:`url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/></filter><rect width='300' height='300' filter='url(%23n)'/></svg>")`}}/>;

// Product image, 1080 wide square, with light sweep + glow
const Product: React.FC<{scale:number; x?:number; y?:number; glow?:number; sweep?:number}> = ({scale, x=0, y=0, glow=0, sweep=-1}) => (
  <AbsoluteFill>
    <div style={{position:'absolute', left:0, top:420, width:1080, height:1080, transform:`perspective(1800px) rotateY(${Math.sin(useCurrentFrame()/55)*5}deg) rotateX(${Math.cos(useCurrentFrame()/70)*2}deg) translate(${x}px,${y}px) scale(${scale})`, transformOrigin:'50% 50%',
      WebkitMaskImage:'linear-gradient(to bottom, transparent 0, #000 90px, #000 calc(100% - 90px), transparent 100%)'}}>
      <Img src={staticFile('pack.jpg')} style={{width:1080, height:1080, display:'block'}}/>
      {/* red glow from the eye openings and mouth */}
      <div style={{position:'absolute', inset:0, opacity:glow, mixBlendMode:'screen',
        background:'radial-gradient(ellipse 18% 9% at 56% 42%, rgba(255,40,50,.9), transparent 70%), radial-gradient(ellipse 12% 7% at 37% 41%, rgba(255,40,50,.8), transparent 70%), radial-gradient(ellipse 14% 7% at 42% 66%, rgba(255,40,50,.8), transparent 70%), radial-gradient(ellipse 50% 40% at 52% 62%, rgba(255,60,70,.35), transparent 70%)'}}/>
      {sweep>=0 && <div style={{position:'absolute', inset:0, mixBlendMode:'soft-light', background:`linear-gradient(105deg, transparent ${sweep-18}%, rgba(255,255,255,.9) ${sweep}%, transparent ${sweep+18}%)`}}/>}
    </div>
  </AbsoluteFill>
);

export const Bg: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{background:`radial-gradient(ellipse at 50% ${40+Math.sin(f/90)*4}%, #f6dcd8 0%, #e5c6c1 50%, #b98482 100%)`}}/>;
};

// 0-3.3s : hook on chocolate
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const out = interpolate(f,[84,100],[1,0],clamp);
  const line = interpolate(f,[58,86],[0,1],{...clamp,easing:ease});
  return <AbsoluteFill style={{background:CHOC, opacity:1}}>
    <AbsoluteFill style={{background:'radial-gradient(circle at 50% 55%, rgba(163,18,42,.35), transparent 60%)'}}/>
    <AbsoluteFill style={{justifyContent:'center', alignItems:'center', textAlign:'center', padding:90}}>
      <div style={{opacity:out}}>
        <div><Word t="À 50 ans," at={6} size={118}/></div>
        <div style={{marginTop:10}}><Word t="je veux voir." at={26} size={118} color={ROSE} style={{fontStyle:'italic'}}/></div>
        <div style={{height:3, width:line*340, background:RUBIS, margin:'44px auto 0'}}/>
      </div>
    </AbsoluteFill>
  </AbsoluteFill>;
};

// 3-8.5s : reveal with iris
const Reveal: React.FC = () => {
  const f = useCurrentFrame();
    const scale = interpolate(f,[0,150],[1.0,1.22],{...clamp,easing:Easing.out(Easing.quad)});
  const glow = interpolate(f,[40,80],[0,1],clamp) * (0.85+0.15*Math.sin(f/10));
  const sweep = interpolate(f,[60,125],[-20,120],clamp);
  const t = interpolate(f,[88,110],[0,1],{...clamp,easing:ease});
  return <AbsoluteFill>
    <Bg/><Petals n={10}/><Product scale={scale} y={interpolate(f,[0,150],[40,-30],clamp)} glow={glow} sweep={sweep}/>
    <AbsoluteFill style={{justifyContent:'flex-end', alignItems:'center', paddingBottom:210}}>
      <div style={{opacity:t, transform:`translateY(${(1-t)*30}px)`, textAlign:'center'}}>
        <div style={{fontFamily:serif, fontSize:130, color:CHOC, letterSpacing:4}}>Éclat Rubis</div>
        <div style={{fontFamily:sans, fontWeight:300, fontSize:34, color:RUBIS, letterSpacing:12, marginTop:6}}>LE MASQUE LUMIÈRE ROUGE</div>
      </div>
    </AbsoluteFill>
  </AbsoluteFill>;
};

// 8.5-13.5s : ritual, tight crops and big words
const Ritual: React.FC = () => {
  const f = useCurrentFrame();
  const scale = interpolate(f,[0,150],[1.7,2.1],{...clamp});
  const x = interpolate(f,[0,150],[160,40],clamp), y = interpolate(f,[0,150],[-60,-140],clamp);
  const glow = 0.9+0.1*Math.sin(f/8);
  const words = [['10 minutes.',4],['Un thé.',38],['Un rituel.',72]] as const;
  const idx = f<38?0:f<72?1:2;
  const local = f - words[idx][1];
  const p = interpolate(local,[0,18],[0,1],{...clamp,easing:ease});
  const q = interpolate(local,[30,36],[1,idx<2?0:1],clamp);
  return <AbsoluteFill style={{background:CHOC}}>
    <AbsoluteFill style={{opacity:.95}}><Bg/><Product scale={scale} x={x} y={y} glow={glow}/></AbsoluteFill>
    <AbsoluteFill style={{background:'linear-gradient(to top, rgba(42,18,16,.82), rgba(42,18,16,.1) 55%, rgba(42,18,16,.5))'}}/>
    <AbsoluteFill style={{justifyContent:'flex-end', paddingBottom:260, paddingLeft:90, paddingRight:90}}>
      <div style={{opacity:Math.min(p,q), transform:`translateY(${(1-p)*40}px)`, fontFamily:serif, fontSize:150, color:'#fff', lineHeight:1}}>{words[idx][0]}</div>
      <div style={{height:3, width:interpolate(f,[0,140],[80,700],clamp), background:RUBIS, marginTop:30}}/>
    </AbsoluteFill>
  </AbsoluteFill>;
};


const Detail: React.FC = () => {
  const f = useCurrentFrame();
  const glow = 0.9+0.1*Math.sin(f/7);
  const x = interpolate(f,[0,150],[330,-120],{...clamp,easing:Easing.inOut(Easing.quad)});
  const y = interpolate(f,[0,150],[-260,-420],clamp);
  const scale = interpolate(f,[0,150],[2.3,2.7],clamp);
  const words = [['Douce.',6],['Légère.',50],['Confortable.',94]] as const;
  const idx = f<50?0:f<94?1:2;
  const local = f - words[idx][1];
  const p = interpolate(local,[0,18],[0,1],{...clamp,easing:ease});
  const q = idx<2 ? interpolate(local,[32,42],[1,0],clamp) : interpolate(f,[118,136],[1,0],clamp);
  return <AbsoluteFill style={{background:CHOC}}>
    <Bg/><Product scale={scale} x={x} y={y} glow={glow} sweep={interpolate(f,[10,110],[-20,120],clamp)}/>
    <AbsoluteFill style={{background:'linear-gradient(to top, rgba(42,18,16,.85), rgba(42,18,16,0) 50%), radial-gradient(ellipse at 50% 45%, transparent 40%, rgba(42,18,16,.55) 100%)'}}/>
    <AbsoluteFill style={{justifyContent:'flex-end', paddingBottom:250, paddingLeft:90, paddingRight:90}}>
      <div style={{opacity:Math.min(p,q), transform:`translateY(${(1-p)*40}px)`, fontFamily:serif, fontSize:160, color:'#fff', lineHeight:1}}>{words[idx][0]}</div>
      <div style={{fontFamily:sans, fontWeight:300, fontSize:34, color:ROSE, letterSpacing:10, marginTop:20, opacity:interpolate(f,[10,30],[0,1],clamp)}}>PENSÉ POUR VOTRE VISAGE</div>
    </AbsoluteFill>
  </AbsoluteFill>;
};

export const Leak: React.FC<{seed?:number}> = ({seed=0}) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const p = f/(durationInFrames-1);
  const a = Math.sin(p*Math.PI);
  const pos = -30 + p*160;
  return <AbsoluteFill style={{opacity:a*0.9, mixBlendMode:'screen', background:`linear-gradient(${100+seed*6}deg, transparent ${pos-30}%, rgba(255,120,110,.85) ${pos-8}%, rgba(255,235,225,.95) ${pos}%, rgba(200,30,60,.7) ${pos+10}%, transparent ${pos+34}%)`}}/>;
};

// promise + logo
export const End: React.FC = () => {
  const f = useCurrentFrame();
  const lg = interpolate(f,[90,116],[0,1],{...clamp,easing:ease});
  const sun = spring({frame:f-70, fps:30, config:{damping:200}});
  return <AbsoluteFill style={{background:CHOC}}>
    <AbsoluteFill style={{background:`radial-gradient(circle at 50% ${80-sun*30}%, rgba(200,40,60,${.55*sun}), transparent 55%)`}}/>
    <AbsoluteFill style={{justifyContent:'center', alignItems:'center', textAlign:'center', padding:80}}>
      <div style={{marginTop:-260}}>
        <div><Word t="Revoyez dans le miroir" at={4} size={92}/></div>
        <div><Word t="la femme que" at={22} size={92}/></div>
        <div><Word t="vous étiez." at={40} size={92} color={ROSE} style={{fontStyle:'italic'}}/></div>
      </div>
      <div style={{position:'absolute', bottom:330, opacity:lg, transform:`scale(${.92+.08*lg})`}}><Img src={staticFile('logo.png')} style={{width:520}}/></div>
      <div style={{position:'absolute', bottom:150, opacity:lg, fontFamily:sans, fontWeight:300, color:ROSE, fontSize:34, letterSpacing:3, lineHeight:1.6}}>
        eclatrubis.com<br/><span style={{fontSize:28, opacity:.8}}>30 jours satisfait ou remboursé · Retour gratuit</span>
      </div>
    </AbsoluteFill>
  </AbsoluteFill>;
};

export const Ad: React.FC = () => {
  return <AbsoluteFill style={{background:CHOC}}>
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={100}><Hook/></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={iris({width:1080,height:1920})} timing={linearTiming({durationInFrames:28})}/>
      <TransitionSeries.Sequence durationInFrames={180}><Reveal/></TransitionSeries.Sequence>
      <TransitionSeries.Overlay durationInFrames={26}><Leak seed={2}/></TransitionSeries.Overlay>
      <TransitionSeries.Sequence durationInFrames={150}><Detail/></TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames:14})}/>
      <TransitionSeries.Sequence durationInFrames={130}><Ritual/></TransitionSeries.Sequence>
      <TransitionSeries.Overlay durationInFrames={26}><Leak seed={5}/></TransitionSeries.Overlay>
      <TransitionSeries.Sequence durationInFrames={200}><End/></TransitionSeries.Sequence>
    </TransitionSeries>
    <Grain/>
  </AbsoluteFill>;
};
