import {useEffect, useState} from 'react';
import {portfolioData as data} from './data';
import {About} from './components/About';
import {Skills} from './components/Skills';
import {Experience} from './components/Experience';
import {Contact} from './components/Contact';
import {Footer} from './components/Footer';
import {Icons} from './components/Icons';
import {Intro, Showcase, Portrait} from './Showcase';
import './studio.css';

const links = [["profile",'Profil'],['skills','Compétences'],['projects','Projets'],['experience','Parcours'],['contact','Contact ↗']];

export function App() {
  const [dark,setDark] = useState(()=>localStorage.getItem('ly-theme') === 'dark');
  const [open,setOpen] = useState(false);
  useEffect(()=>{
    const theme = dark ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('ly-theme',theme);
  },[dark]);
  useEffect(()=>{
    const close = e=>{if(e.key==='Escape')setOpen(false)};
    window.addEventListener('keydown',close);
    const id=window.location.hash.slice(1);
    if(id) document.getElementById(id)?.scrollIntoView({behavior:'instant'});
    return ()=>window.removeEventListener('keydown',close);
  },[]);
  return <div className="portfolio-app">
    <header className="mast">
      <div className="container mast-inner">
        <a className="signature" href="#hero" onClick={()=>setOpen(false)}>
          <img src={data.personal.photos[0]} alt=""/> Ousmane Ly
        </a>
        <nav id="navigation" className={open?'expanded':''} aria-label="Navigation principale">
          {links.map(([id,label])=><a key={id} href={'#'+id} onClick={()=>setOpen(false)}>{label}</a>)}
        </nav>
        <button onClick={()=>setDark(!dark)} aria-label={dark?'Mode clair':'Mode sombre'}>{dark?<Icons.Sun/>:<Icons.Moon/>}</button>
        <button className="drawer-button" aria-controls="navigation" aria-expanded={open} onClick={()=>setOpen(!open)} aria-label="Menu">{open?'×':'☰'}</button>
      </div>
    </header>
    <main>
      <Intro personal={data.personal}/>
      <Showcase projects={data.projects}/>
      <div id="profile" className="profile-area">
        <Portrait personal={data.personal}/>
        <About stats={data.stats} languages={data.languages}/>
      </div>
      <Skills skills={data.skills}/>
      <Experience education={data.education} experiences={data.experiences}/>
      <Contact personal={data.personal}/>
    </main>
    <Footer personal={data.personal}/>
  </div>
}
export default App;
