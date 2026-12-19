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
    // Warm the image cache for both the automatic tap and the study controls.
    if (demo.result.image) {
      const nextScreen = new Image();
      nextScreen.src = demo.result.image;
    }
    if (!window.IntersectionObserver) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let tapTimer;
    let finishTimer;
    let played = false;
    const observer = new IntersectionObserver(([entry])=>{
      window.clearTimeout(tapTimer);
      window.clearTimeout(finishTimer);
      if (played || motion.matches) return;
      if (!entry.isIntersecting || entry.intersectionRatio < .6) {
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
      : <img className={preview ? 'home-preview' : undefined} src={image} alt={name+' '+label} loading={featured && phase !== 'done' ? 'lazy' : 'eager'}/>}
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

const walkthroughScreens = {
  CARTograph: [screens.CARTograph[1], demos.CARTograph.result, screens.CARTograph[2]],
  'Digital Closet': [screens['Digital Closet'][0], screens['Digital Closet'][1], demos['Digital Closet'].result],
  ClassMail: [screens.ClassMail[0], screens.ClassMail[1], demos.ClassMail.result]
};

function ScreenDetail({detail}) {
  return <figure className={'study-crop study-crop--'+detail.image}>
    {detail.image === 'mail'
      ? <ClassMailScreen view="mail" label={detail.alt}/>
      : <img src={detail.image === 'looks' ? closetHome : deals} alt={detail.alt}/>}
  </figure>;
}

function Walkthrough({study}) {
  const [active, setActive] = React.useState(0);
  const current = study.steps[active];
  return <section className="study-walkthrough" aria-labelledby="walkthrough-title">
    <h2 id="walkthrough-title">{study.walkthrough}</h2>
    <div className="study-choices" role="group" aria-label="Choose a screen">
      {study.steps.map((step, index) =>
        <button type="button" key={step.label} aria-pressed={index === active}
          aria-controls="study-screen" onClick={()=>setActive(index)}>{step.label}</button>)}
    </div>
    <div id="study-screen" className="study-screen" aria-live="polite" aria-atomic="true">
      <div className="case-cover-phones">
        <Phone name={study.name} screen={walkthroughScreens[study.name][active]}/>
      </div>
      <div>
        <h3>{current.title}</h3>
        <p>{current.copy}</p>
      </div>
    </div>
    {study.figmaEmbed &&
      <details className="case-prototype">
        <summary>Try the ClassMail prototype</summary>
        <iframe src={study.figmaEmbed} title="Interactive ClassMail prototype" loading="lazy" allowFullScreen/>
      </details>}
  </section>;
}

const CaseStudyReader = forwardRef(function CaseStudyReader({study, onClose}, ref) {
  useEffect(()=>{
    const previous = document.title;
    document.title = study.name+' â€” Lynette Hemingway';
    return () => {document.title = previous;};
  },[study.name]);

  return <section className="study-reader" role="dialog" aria-modal="true" aria-labelledby="case-reader-title" ref={ref} tabIndex={-1}>
    <nav className="case-reader-nav" aria-label="Case study navigation">
      <button type="button" onClick={onClose}>All projects</button>
      <DesignLink study={study}/>
    </nav>
    <article className="case-reader-article">
      <header className="study-hero">
        <div>
          <h1 id="case-reader-title">{study.name}</h1>
          <p>{study.intro}</p>
          <dl>{study.facts.map(([label,value]) =>
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          </dl>
        </div>
        <figure className="case-cover-phones">
          {(study.name === 'CARTograph' ? walkthroughScreens.CARTograph : screens[study.name]).map(screen =>
            <Phone key={screen.label} name={study.name} screen={screen}/>)}
        </figure>
      </header>
      <section className="study-problem">
        <h2>{study.question}</h2>
        <div className="study-panel">
          <div><p>{study.problem}</p><p>{study.decision}</p></div>
          <ScreenDetail detail={study.detail}/>
        </div>
      </section>
      <Walkthrough study={study}/>
      <section className="study-result">
        <h2>{study.result}</h2>
        <div><p>{study.outcome}</p><p>{study.reflection}</p></div>
      </section>
      <footer className="case-reader-footer">
        <button type="button" onClick={onClose}>All projects</button>
        {study.link ? <a href={study.link} target="_blank" rel="noopener noreferrer">See the hackathon entry</a> : <DesignLink study={study}/>}
      </footer>
    </article>
  </section>;
});

export default CaseStudyReader;
