import React, {useState, useEffect, useRef} from 'react';
import {createRoot} from 'react-dom/client';
import {ArrowDown, ArrowRight, Volume2, VolumeX, Sparkles, Heart, Gift, Stars, Instagram, Music2, X} from 'lucide-react';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/600.css';
import '@fontsource/dm-sans/700.css';
import '@fontsource/playfair-display/500.css';
import '@fontsource/playfair-display/500-italic.css';
import '@fontsource/playfair-display/600.css';
import '@fontsource/playfair-display/600-italic.css';
import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
gsap.registerPlugin(ScrollTrigger);

const wishes = [
  {icon:'☀️', title:'More golden mornings', text:'Slow starts, warm sunlight, and nowhere you have to be but exactly where you are.'},
  {icon:'🌷', title:'Little things that bloom', text:'Unexpected flowers, belly laughs, and the kind of joy that sneaks up on you.'},
  {icon:'✨', title:'A year that feels like you', text:'Brave choices, soft landings, and beautiful surprises around every corner.'}
];
function App(){
 const [opened,setOpened]=useState(false), [music,setMusic]=useState(false), [wish,setWish]=useState(false), [sparkles,setSparkles]=useState([]);
 const musicRef=useRef(null);
 const toggleSong=async()=>{
  if(musicRef.current){clearTimeout(musicRef.current.timer);musicRef.current.context.close();musicRef.current=null;setMusic(false);return}
  const AudioContext=window.AudioContext||window.webkitAudioContext;
  if(!AudioContext)return;
  const context=new AudioContext();await context.resume();
  const notes=[523.25,659.25,783.99,1046.5,783.99,659.25,587.33,698.46,880,1046.5,987.77,783.99,659.25,783.99,880,1046.5];
  const state={context,index:0,timer:null};musicRef.current=state;setMusic(true);
  const playNext=()=>{
   if(musicRef.current!==state)return;
   const frequency=notes[state.index++%notes.length], now=context.currentTime;
   [frequency,frequency*2].forEach((hz,i)=>{const osc=context.createOscillator(),gain=context.createGain();osc.type=i?'sine':'triangle';osc.frequency.value=hz;gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(i?.025:.075,now+.025);gain.gain.exponentialRampToValueAtTime(.0001,now+.48);osc.connect(gain);gain.connect(context.destination);osc.start(now);osc.stop(now+.5)});
   state.timer=setTimeout(playNext,360);
  };playNext();
 };
 useEffect(()=>()=>{if(musicRef.current){clearTimeout(musicRef.current.timer);musicRef.current.context.close()}},[]);
 useEffect(()=>{const items=Array.from({length:34},(_,i)=>({left:Math.random()*100,delay:Math.random()*8,duration:8+Math.random()*12,size:2+Math.random()*4}));setSparkles(items)},[]);
 useEffect(()=>{
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const ctx=gsap.context(()=>{
   gsap.from('.hero-copy > *',{y:24,opacity:0,duration:.85,stagger:.12,ease:'power3.out',delay:.15});
   gsap.from('.hero-art .arch',{y:35,scale:.94,opacity:0,duration:1.1,ease:'back.out(1.4)',delay:.25});
   gsap.to('.sun-disc',{scale:1.08,duration:2.6,repeat:-1,yoyo:true,ease:'sine.inOut',transformOrigin:'center'});
   gsap.to('.flower',{rotation:8,stagger:.18,duration:1.8,repeat:-1,yoyo:true,ease:'sine.inOut',transformOrigin:'50% 90%'});
   gsap.utils.toArray('.note-section,.wish-heading,.finale > *').forEach((el)=>gsap.from(el,{y:24,opacity:0,duration:.8,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}}));
   gsap.from('.letter',{y:45,rotation:5,opacity:0,duration:.9,ease:'power3.out',scrollTrigger:{trigger:'.letter',start:'top 85%',once:true}});
   gsap.from('.wish-card',{y:35,opacity:0,stagger:.16,duration:.7,ease:'power2.out',scrollTrigger:{trigger:'.wish-grid',start:'top 85%',once:true}});
   gsap.to('.orbit-note',{y:-8,repeat:-1,yoyo:true,duration:2.2,ease:'sine.inOut'});
  });
  return()=>ctx.revert();
 },[]);
 const celebrate=()=>{setOpened(true);setTimeout(()=>document.getElementById('note')?.scrollIntoView({behavior:'smooth'}),300)};
 return <main>
  <div className="grain"/><div className="ambient"><span className="orb orb-a"/><span className="orb orb-b"/>{sparkles.map((s,i)=><i key={i} className="speck" style={{left:s.left+'%',animationDelay:s.delay+'s',animationDuration:s.duration+'s',width:s.size,height:s.size}}/>)}</div>
  <header className="topbar"><a className="brand" href="#top"><span className="brand-icon">d.</span><span>a little something <i>for you</i></span></a><button className="sound" onClick={toggleSong} aria-label="Toggle birthday melody"><span className="sound-bars"><b/><b/><b/><b/></span>{music?<Volume2 size={15}/>:<VolumeX size={15}/>} <span className="sound-label">{music?'song playing':'play birthday song'}</span></button>{music&&<div className="music-pop"><div><span className="music-dot"/> NOW PLAYING <button onClick={toggleSong} aria-label="Stop music"><X size={13}/></button></div><strong>Happy Birthday ♡</strong><small>Original chime melody · plays offline</small><div className="equalizer"><i/><i/><i/><i/><i/><i/><i/><i/></div></div>}</header>
  <section className="hero" id="top"><div className="hero-copy"><div className="eyebrow"><span/> A DAY MADE FOR YOU <span/></div><p className="small-date">A little note for</p><h1>Happy birthday,<br/><em>Devika.</em></h1><p className="intro">Today, the universe gets to celebrate its favourite little plot twist: <strong>you.</strong></p><button className="primary" onClick={celebrate}>Open your little surprise <ArrowRight size={17}/></button><div className="hero-foot"><span className="heart-outline">♡</span><span>made with a little extra love</span></div></div>
   <div className="hero-art"><div className="art-glow"/><div className="arch"><div className="arch-inner"><div className="sun-disc"/><div className="flower f1">✿</div><div className="flower f2">✿</div><div className="flower f3">✿</div><div className="flower f4">✿</div><div className="flower f5">✿</div><div className="flower f6">✿</div><div className="stem st1"/><div className="stem st2"/><div className="stem st3"/><div className="stem st4"/><div className="silhouette"><div className="head"/><div className="body"/></div><div className="dress"/></div><div className="arch-shadow"/></div><div className="orbit-note note-one">♡ <small>your day</small></div><div className="orbit-note note-two">✧</div><div className="caption-card"><span>another trip</span><strong>around the sun ☼</strong></div><div className="mini-star">✳</div></div>
   <button className="scroll-cue" onClick={()=>document.getElementById('note').scrollIntoView({behavior:'smooth'})}><span>SCROLL TO THE GOOD STUFF</span><ArrowDown size={15}/></button>
  </section>
  <section className="note-section" id="note"><div className="section-kicker"><Sparkles size={14}/> A NOTE FOR YOUR NEW CHAPTER</div><div className="note-layout"><div><h2>Here’s to the<br/><em>magic in you.</em></h2><p className="note-lead">Some people make the world feel a little more golden just by being in it. You’re one of those people.</p></div><div className="letter"><div className="letter-top"><span>DEAR DEVIKA,</span><Heart size={16}/></div><p>May this next year bring you the sort of happiness that stays long after the candles go out. Keep being wonderfully, unapologetically you — the world is brighter for it.</p><div className="signature">With love, <em>always</em> <span>♡</span></div><div className="postmark">FOR<br/>YOU</div></div></div></section>
  <section className="wishes-section"><div className="wish-heading"><div><div className="section-kicker"><Stars size={14}/> A FEW WISHES, JUST FOR YOU</div><h2>Make a wish.<br/><em>Then make it happen.</em></h2></div><p>May the year ahead be full of little moments that turn into your favourite memories.</p></div><div className="wish-grid">{wishes.map((w,i)=><article className="wish-card" key={w.title} style={{'--i':i}}><span className="wish-icon">{w.icon}</span><span className="wish-number">0{i+1}</span><h3>{w.title}</h3><p>{w.text}</p><span className="card-line"/></article>)}</div></section>
  <section className="finale"><div className="finale-spark">✳</div><div className="section-kicker">THE MOST IMPORTANT PART</div><h2>Go be <em>celebrated.</em></h2><p>Eat the cake. Take the picture. Make the wish.<br/>This day is yours, Devika.</p><button className={'wish-button '+(wish?'wished':'')} onClick={()=>setWish(!wish)}>{wish?<><Heart size={17} fill="currentColor"/> Wish sent into the universe</>:<>Send a wish her way <Heart size={16}/></>}</button><div className="footer-note">A tiny corner of the internet, just for you <span>✧</span></div></section>
  <footer><span>© MADE WITH LOVE & A LITTLE BIT OF MAGIC</span><a href="https://www.instagram.com/magar_devika78/" target="_blank" rel="noreferrer"><Instagram size={14}/> SAY HELLO <ArrowRight size={13}/></a></footer>
  {opened&&<div className="modal-backdrop" onClick={()=>setOpened(false)}><div className="surprise-modal" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setOpened(false)}><X size={18}/></button><div className="gift-icon"><Gift size={27}/></div><span className="section-kicker">A LITTLE BIRTHDAY REMINDER</span><h2>You are someone’s<br/><em>favourite reason to smile.</em></h2><p>And today? You get to be your own favourite, too. Happy birthday, Devika ♡</p><button className="primary" onClick={()=>{setOpened(false);document.getElementById('note').scrollIntoView({behavior:'smooth'})}}>Keep the good feelings coming <ArrowRight size={16}/></button><div className="modal-confetti">✦　✿　✧　♡　✳</div></div></div>}
 </main>
}

createRoot(document.getElementById('root')).render(<App/>);
