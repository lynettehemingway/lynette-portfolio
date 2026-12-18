import React, {forwardRef, useEffect} from 'react';
import {ArrowLeft, ArrowUpRight} from '@phosphor-icons/react';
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
  ClassMail: [
    {view:'mail', label:'All Mail'},
    {view:'deadlines', label:'Deadlines'},
    {view:'report', label:'BIO101 lab report'}
  ]
};

export function PhoneGroup({name}) {
  return <div className="case-cover-phones">
    {screens[name].map(({view, image, label, framed, preview}) =>
      <div key={label} className={'case-phone' + (framed ? ' case-phone--framed' : '')}>
        {view
          ? <ClassMailScreen view={view} label={name+' '+label}/>
          : <img className={preview ? 'home-preview' : undefined} src={image} alt={name+' '+label} loading="lazy"/>}
        {!framed && <span aria-hidden="true"/>}
      </div>
    )}
  </div>;
}

function DesignLink({study}) {
  return <a href={study.figmaLink} target="_blank" rel="noopener noreferrer">
    {study.figmaEmbed ? 'Try the prototype' : 'View in Figma'} <ArrowUpRight size={16}/>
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
      <button type="button" onClick={onClose}><ArrowLeft size={17}/> All projects</button>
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
        <button type="button" onClick={onClose}><ArrowLeft size={16}/> All projects</button>
        {study.link ? <a href={study.link} target="_blank" rel="noopener noreferrer">See the hackathon entry <ArrowUpRight size={16}/></a> : <DesignLink study={study}/>}
      </footer>
    </article>
  </section>;
});

export default CaseStudyReader;
