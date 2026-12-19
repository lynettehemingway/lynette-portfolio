import React, {forwardRef, useEffect} from 'react';
import mapScreen from '../../assets/cartograph/map.png';
import loginScreen from '../../assets/cartograph/login.png';
import homeScreen from '../../assets/cartograph/home-preview.png';
import ClassMailScreen from './ClassMailScreen';
import './case-study-reader.css';

const screens = {
  CARTograph: [
    {image:loginScreen, label:'Sign in', framed:true},
    {image:homeScreen, label:'Home with map preview and recent activity', framed:true, preview:true},
    {image:mapScreen, label:'Map and nearby stores'}
  ],
  'Digital Closet': [
    {route:'home',label:'Home'},
    {route:'closet',label:'My Closet'},
    {route:'looks',label:'Saved looks'}
  ],
  ClassMail: [
    {view:'mail', label:'All Mail'},
    {view:'deadlines', label:'Deadlines'},
    {view:'report', label:'BIO101 lab report'}
  ]
};

function ClosetPreview({route,label}) {
  const frame = React.useRef(null);
  useEffect(()=>{
    const el = frame.current;
    const resize = new ResizeObserver(([entry])=>{
      el.style.transform = 'scale('+entry.contentRect.width/402+')';
    });
    resize.observe(el.parentElement);
    return ()=>resize.disconnect();
  },[]);
  return <div className="closet-screen" inert="">
    <iframe ref={frame} title={'Digital Closet '+label} tabIndex={-1} loading="lazy"
      src={'https://dressing-room-theta.vercel.app/#'+route}/>
  </div>;
}

// Positions are percentages of the visible device, in the order of its screens.
const demoTaps = {
  CARTograph: [[51,46], [50,56], null],
  'Digital Closet': [[38,94], [86,94], null],
  ClassMail: [[58,17], [46,28], null]
};

function Phone({name, initialScreen, interactive}) {
  const [index, setIndex] = React.useState(initialScreen);
  const [tapping, setTapping] = React.useState(false);
  const device = React.useRef(null);
  const states = screens[name];

  useEffect(()=>{
    if (!interactive) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer;
    let visible = false;
    let screen = initialScreen;
    function play() {
      const point = demoTaps[name][screen];
      setTapping(Boolean(point));
      timer = window.setTimeout(()=>{
        screen = (screen + 1) % states.length;
        setTapping(false);
        setIndex(screen);
        timer = window.setTimeout(play, 3250);
      }, point ? 750 : 900);
    }
    function sync() {
      window.clearTimeout(timer);
      setTapping(false);
      if (motion.matches) setIndex(initialScreen);
      if (visible && !document.hidden && !motion.matches) {
        timer = window.setTimeout(play, 1900 + initialScreen * 620);
      }
    }
    const observer = new IntersectionObserver(([entry])=>{
      visible = entry.isIntersecting;
      sync();
    }, {threshold:.45});
    observer.observe(device.current);
    motion.addEventListener('change',sync);
    document.addEventListener('visibilitychange',sync);
    return ()=>{
      observer.disconnect();
      window.clearTimeout(timer);
      motion.removeEventListener('change',sync);
      document.removeEventListener('visibilitychange',sync);
    };
  },[interactive, initialScreen, name, states]);

  const {route, view, image, label, framed, preview} = states[index];
  const point = demoTaps[name][index];
  const contents = <>
    {route ? <ClosetPreview route={route} label={label}/> : view
      ? <ClassMailScreen view={view} label={name+' '+label}/>
      : <img className={preview ? 'home-preview' : undefined} src={image} alt={name+' '+label} loading="lazy"/>}
    {!framed && <span aria-hidden="true"/>}
  </>;
  const className = 'case-phone' + (framed ? ' case-phone--framed' : '');
  return interactive
    ? <div ref={device} className={className + ' project-phone'}>
        <div className="phone-state" key={index}>{contents}</div>
        {tapping && point && <i className="demo-touch" aria-hidden="true"
          style={{left:point[0]+'%',top:point[1]+'%'}}/>}
      </div>
    : <div className={className}>{contents}</div>;
}

export function PhoneGroup({name, interactive = false}) {
  return <div className="case-cover-phones">
    {screens[name].map(({label}, index) =>
      <Phone key={label} name={name} initialScreen={index} interactive={interactive}/>)}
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
