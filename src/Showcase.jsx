import {useEffect, useRef, useState} from 'react';

export function Intro({personal}) {
  const player = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(()=>{
    const v=player.current;
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      v.play().catch(()=>{});
    }
  },[]);
  function toggle() {
    const v=player.current;
    if(!v.paused) v.pause();
    else {
      if(v.ended) v.currentTime=0;
      v.play().catch(()=>setFailed(true));
    }
  }
  return <section className="opening" id="hero">
    <div className="container intro">
      <div>
        <p className="role">{personal.title}</p>
        <h1>Mohamed<br/>Ousmane Ly<span>.</span></h1>
        <p className="stack">React　·　Node.js　·　SQL</p>
        <div className="actions">
          <a className="blue" href="#projects">Voir mes projets ↓</a>
          <a href={personal.cvUrl} download="CV_Mohamed_Ousmane_LY.pdf">Mon CV ↗</a>
        </div>
      </div>
      <div className="laptop">
        <video muted playsInline preload="metadata" width="1080" height="1080" style={{maskImage:"none",WebkitMaskImage:"none",borderRadius:24}} ref={player}
          poster="/macbook-projets.jpg" src="/macbook-projets.mp4" aria-label="Le MacBook affiche du code React puis BATIPME-SN, SMI PULSE, Chatbot SMI et Dashboard RH"
          onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} onError={()=>setFailed(true)}/>
        {!failed && <button className="play" onClick={toggle} aria-label={playing?'Mettre en pause':'Lire l’animation'}>{playing?'Ⅱ':'↻'}</button>}
      </div>
    </div>
  </section>;
}

export function Portrait({personal}) {
  const [index,setIndex]=useState(0);
  const [paused,setPaused]=useState(false);
  const count=personal.photos.length;
  useEffect(()=>{
    if(paused || count<2) return;
    const timer=window.setInterval(()=>setIndex(i=>(i+1)%count),3000);
    return ()=>window.clearInterval(timer);
  },[paused,count]);
  return <div className="container portrait">
    <div style={{position:'relative'}}>
      <button style={{display:'block',width:'100%'}} onClick={()=>setIndex(i=>(i+1)%count)} aria-label="Photo suivante">
        {personal.photos.map((src,i)=><img key={src} src={src} alt={personal.name} aria-hidden={i!==index}
          style={{position:i===0?'relative':'absolute',inset:0,opacity:i===index?1:0,transition:'opacity .45s ease'}}/>)}
        <span>{index+1} / {count}　→</span>
      </button>
      <button style={{position:'absolute',bottom:16,left:16,background:'#000a',color:'white',borderRadius:30,padding:'10px 16px'}}
        onClick={()=>setPaused(p=>!p)} aria-label={paused?'Reprendre le défilement':'Suspendre le défilement'}>
        {paused?'▶':'Ⅱ'}
      </button>
    </div>
    <div><p className="role">{personal.subtitle}</p>
      <h2>À propos de moi</h2><p>{personal.bio}</p>
      <div className="actions"><a href={personal.github}>GitHub ↗</a><a href="#contact">Me contacter →</a></div>
    </div>
  </div>
}

export function Showcase({projects}) {
  const [filter,setFilter]=useState('all');
  const selected=projects.filter(p=>filter==='all'||p.category===filter);
  return <section id="projects" className="container work">
    <div className="work-head"><h2>Projets sélectionnés</h2>
      <div className="filters">{[['all','Tous'],['web','Web'],['ai','IA']].map(([key,label])=>
        <button key={key} aria-pressed={filter===key} onClick={()=>setFilter(key)}>{label}</button>)}</div>
    </div>
    <div className="works">
      {selected.map(p=>{
        const lead=p.id==='batipme-sn';
        return <article key={p.id} className={lead?'lead':''}>
          {lead?<div className="cover"><h3>BATIPME-SN</h3><p>Gestion de chantiers</p></div>:
            <div className="app-icon" aria-hidden="true">{p.category==='ai'?'✳':p.id==='eval-profs'?'≋':'▥'}</div>}
          <div className="copy">
            {p.status&&<small>{p.status}</small>}
            {!lead&&<h3>{p.title}</h3>}
            <p>{p.description}</p><p className="metrics">{p.metrics}</p>
            <div className="tags">{p.technologies.map(t=><span key={t}>{t}</span>)}</div>
            <div className="actions">{p.demoUrl&&<a href={p.demoUrl} target="_blank" rel="noreferrer">Voir la démo ↗</a>}
              <a href={p.githubUrl} target="_blank" rel="noreferrer">Code GitHub ↗</a></div>
          </div>
        </article>
      })}
    </div>
  </section>
}
