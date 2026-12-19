import React, {forwardRef, useEffect} from 'react';
import mapScreen from '../../assets/cartograph/map.png';
import loginScreen from '../../assets/cartograph/login.png';
import homeScreen from '../../assets/cartograph/home-preview.png';
import deals from '../../assets/cartograph/nearby-deals.jpg';
import closetHome from '../../assets/closet/home.jpg';
import clothes from '../../assets/closet/clothes.jpg';
import wishlist from '../../assets/closet/wishlist.jpg';
import closetItem from '../../assets/closet/item.jpg';
import ClassMailScreen from './ClassMailScreen';
import './case-study-reader.css';

const screens = {
  CARTograph: [
    {image:loginScreen, label:'Sign in', framed:true},
    {image:homeScreen, label:'Home with map preview and recent activity', framed:true, preview:true},
    {image:mapScreen, label:'Map and nearby stores'}
  ],
  'Digital Closet': [
    {image:closetHome,label:'Home', hasIsland:true},
    {image:clothes,label:'My Clothes', hasIsland:true},
    {image:closetItem,label:'Levi Dad Jeans details', hasIsland:true}
  ],
  ClassMail: [
    {view:'mail', label:'All Mail'},
    {view:'deadlines', label:'Deadlines'},
    {view:'classes', label:'Classes'}
  ]
};

const demos = {
  CARTograph: {point:[26,29], result:{image:deals,label:'Nearby Deals'}},
  'Digital Closet': {point:[51,11], result:{image:wishlist,label:'Wishlist',hasIsland:true}},
  ClassMail: {point:[48,26], result:{view:'report',label:'BIO101 lab report'}}
};

function Phone({name, screen, featured, demo}) {
  const [phase, setPhase] = React.useState('initial');
  const device = React.useRef(null);
  useEffect(()=>{
    if (!demo) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let tapTimer;
    let finishTimer;
    let played = false;
    const observer = new IntersectionObserver(([entry])=>{
      window.clearTimeout(tapTimer);
      window.clearTimeout(finishTimer);
      if (played || motion.matches) return;
      if (!entry.isIntersecting) {
        setPhase('initial');
        return;
      }
      tapTimer = window.setTimeout(()=>{
        setPhase('tap');
        finishTimer = window.setTimeout(()=>{
          played = true;
          setPhase('done');
          observer.disconnect();
        }, 750);
      }, 1350);
    }, {threshold:.6});
    observer.observe(device.current);
    return ()=>{
      observer.disconnect();
      window.clearTimeout(tapTimer);
      window.clearTimeout(finishTimer);
    };
  },[demo]);

  const {view,image,label,framed,preview,hasIsland} = phase === 'done' ? demo.result : screen;
  const contents = <>
    {view ? <ClassMailScreen view={view} label={name+' '+label}/>
      : <img className={preview ? 'home-preview' : undefined} src={image} alt={name+' '+label} loading="lazy"/>}
    {!framed && !hasIsland && <span aria-hidden="true"/>}
  </>;
  return <div ref={device} className={'case-phone'+(framed?' case-phone--framed':'')+(featured?' project-phone':'')}>
    {phase === 'done' ? <div className="phone-state">{contents}</div> : contents}
    {phase === 'tap' && <i className="demo-touch" aria-hidden="true"
      style={{left:demo.point[0]+'%',top:demo.point[1]+'%'}}/>}
  </div>;
}

export function PhoneGroup({name, interactive = false}) {
  return <div className="case-cover-phones">
    {screens[name].map(({label}, index) =>
      <Phone key={label} name={name} screen={screens[name][index]} featured={interactive}
        demo={interactive && index === 1 ? demos[name] : undefined}/>)}
  </div>;
}

function DesignLink({study}) {
  return <a href={study.site || study.figmaLink} target="_blank" rel="noopener noreferrer">
    {study.site ? 'Open The Dressing Room' : study.figmaEmbed ? 'Try the prototype' : 'View in Figma'}
  </a>;
}

const CaseStudyReader = forwardRef(function CaseStudyReader({study, onClose}, ref) {
  useEffect(()=>{
    const previous = document.title;
    document.title = study.name+' — Lynette Hemingway';
    return () => {document.title = previous;};
  },[study.name]);

  return <section className="study-reader" role="dialog" aria-modal="true" aria-labelledby="case-reader-title" ref={ref} tabIndex={-1}>
    <nav className="case-reader-nav" aria-label="Case study navigation">
      <button type="button" onClick={onClose}>All projects</button>
      <DesignLink study={study}/>
    </nav>
    <article className="case-reader-article">
      <header className="case-reader-intro">
        <h1 id="case-reader-title">{study.name}</h1>
        <p>{study.intro}</p>
      </header>
      <figure className="case-cover"><PhoneGroup name={study.name}/></figure>
      {study.story.map((chapter,index) =>
        <section className="case-chapter" key={chapter.title}>
          <h2>{chapter.title}</h2>
          {chapter.paragraphs.map(copy => <p key={copy}>{copy}</p>)}
          {index === 1 && study.figmaEmbed &&
            <details className="case-prototype">
              <summary>Try ClassMail here</summary>
              <iframe src={study.figmaEmbed} title="Interactive ClassMail prototype" loading="lazy" allowFullScreen/>
            </details>}
        </section>
      )}
      <footer className="case-reader-footer">
        <button type="button" onClick={onClose}>All projects</button>
        {study.link ? <a href={study.link} target="_blank" rel="noopener noreferrer">See the hackathon entry </a> : <DesignLink study={study}/>}
      </footer>
    </article>
  </section>;
});

export default CaseStudyReader;
