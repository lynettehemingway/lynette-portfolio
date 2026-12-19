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

function Phone({name, initialScreen, interactive}) {
  const [index, setIndex] = React.useState(initialScreen);
  const states = screens[name];
  const {route, view, image, label, framed, preview} = states[index];
  const next = (index + 1) % states.length;
  const contents = <>
    {route ? <ClosetPreview route={route} label={label}/> : view
      ? <ClassMailScreen view={view} label={name+' '+label}/>
      : <img className={preview ? 'home-preview' : undefined} src={image} alt={name+' '+label} loading="lazy"/>}
    {!framed && <span aria-hidden="true"/>}
  </>;
  const className = 'case-phone' + (framed ? ' case-phone--framed' : '');
  return interactive
    ? <div className={className + ' project-phone'}>
        <div className="phone-state" key={index}>{contents}</div>
        <button type="button" className="phone-next"
          aria-label={name + ': ' + label + '. Show ' + states[next].label}
          onClick={() => setIndex(current => (current + 1) % states.length)}/>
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
