import React, {forwardRef, useEffect, useRef} from 'react';
import {ArrowLeft, ArrowUpRight} from '@phosphor-icons/react';
import mapScreen from '../../assets/cartograph/map.png';
import loginScreen from '../../assets/cartograph/login.png';
import homeScreen from '../../assets/cartograph/home.png';
import './case-study-reader.css';

const screens = [
  {image:loginScreen, title:'A welcoming place to begin', description:'The sign-in screen introduces CARTograph and gives shoppers a starting point for their grocery-planning experience.', label:'Login', framed:true},
  {image:homeScreen, title:'Bring planning into one home', description:'Nearby deals, recipe import, and list building sit alongside a map preview and recent shopping activity.', label:'Home'},
  {image:mapScreen, title:'Keep the trip in view', description:'Nearby stores, travel, and savings belong in the same decision.', label:'Map and nearby stores'},
];

function Phone({screen}) {
  return <div className={`case-phone${screen.framed?' case-phone--framed':''}`}><img src={screen.image} alt={`CARTograph ${screen.label.toLowerCase()} screen`} loading="lazy"/>{!screen.framed&&<span aria-hidden="true"/>}</div>;
}


export function PhoneGroup(){
  return <div className="case-cover-phones">{screens.map(screen=><Phone screen={screen} key={screen.label}/>)}</div>;
}

const CaseStudyReader = forwardRef(function CaseStudyReader({study, highlights, onClose}, ref) {
  const isCarto=study.name==='CARTograph';
  const sections=useRef({});
  useEffect(()=>{const previous=document.title;document.title=`${study.name} — Lynette Hemingway`;return()=>{document.title=previous;};},[study.name]);
  const title=isCarto?'Helping shoppers see the true cost of their grocery trip.':'Bringing academic messages into one calmer view.';
  return <section className={`study-reader ${isCarto?'study-reader--carto':'study-reader--classmail'}`} role="dialog" aria-modal="true" aria-labelledby="case-reader-title" ref={ref} tabIndex={-1}>
    <nav className="case-reader-nav" aria-label="Case study navigation">
      <button type="button" onClick={onClose}><ArrowLeft size={17}/><span>All projects</span></button>
      <span className="case-reader-wordmark">LYNETTE HEMINGWAY <i>/</i> {study.name}</span>
      <a href={study.figmaLink} target="_blank" rel="noopener noreferrer">Figma <ArrowUpRight size={16}/></a>
    </nav>
    <article className="case-reader-article">
      <header className="case-reader-intro">
        <p className="case-eyebrow">{study.name} <span>/</span> {isCarto?'Mobile product design':'Academic communication'}</p>
        <h1 id="case-reader-title">{title}</h1>
        <p className="case-intro-deck">{isCarto?'Price, distance, and meal planning. One connected shopping experience.':'A student-centered MVP connecting messages, classes, and deadlines.'}</p>
      </header>
      <figure className="case-cover">
        {isCarto?<PhoneGroup/>:<img src={study.image} alt="ClassMail academic communication illustration"/>}
        <figcaption>{isCarto?'CARTograph / compare stores, plan a list, choose your trip':'ClassMail / an academic communication MVP'}</figcaption>
      </figure>
      <div className="case-reading-width">
        <section className="case-overview" ref={el=>sections.current.overview=el}>
          <p className="case-eyebrow">Overview</p>
          <p className="case-overview-lead">{study.description} {isCarto?'The goal was to help shoppers weigh grocery savings against the time and cost of getting there.':'The goal was to help students spot what needs attention without checking several systems.'}</p>
          <dl className="case-facts">{Object.entries(study.meta).map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          <div className="case-context"><div><p className="case-eyebrow">Context</p><p>{study.problem}</p><p className="case-audience"><strong>Designed for</strong> {study.users}</p></div><div><p className="case-eyebrow">My role</p><p>{study.roleSummary}</p></div></div>
          <div className="case-outcome-summary"><p className="case-eyebrow">What we delivered</p><p>{highlights.result}</p></div>
        </section>
      </div>
      <aside className="case-problem-band"><div className="case-reading-width"><p className="case-eyebrow">The design question</p><h2>How might we {study.howMightWe.charAt(0).toLowerCase()+study.howMightWe.slice(1)}</h2></div></aside>
      <div className="case-reading-width case-story">
        <nav className="case-chapter-nav" aria-label="Jump to case study section">{[['research','Understanding'],['ideation','Design approach'],['design','The experience'],['reflection','Outcome']].map(([key,label])=><button key={key} type="button" onClick={()=>sections.current[key]?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'})}>{label}</button>)}</nav>
        <section className="case-chapter" ref={el=>sections.current.research=el}>
          <p className="case-eyebrow">01 / Understanding the problem</p>
          <h2>{isCarto?'A cheaper basket is only part of the picture.':'More places to check. More chances to miss something.'}</h2>
          <p className="case-section-intro">{highlights.signal}</p>
          <div className="case-research-notes"><h3>{isCarto?'Workflow review & technical exploration':'Student concept survey'}</h3><ul>{study.research.map(item=><li key={item}>{item}</li>)}</ul></div>
          <div className="case-insights">{study.insights.map((insight,index)=><div key={insight}><p className="case-eyebrow">Insight {String(index+1).padStart(2,'0')}</p><h3>{insight}</h3></div>)}</div>
        </section>
        <section className="case-chapter" ref={el=>sections.current.ideation=el}>
          <p className="case-eyebrow">02 / From insight to direction</p>
          <h2>{isCarto?'Connect the decisions that usually happen apart.':'Organize around the next action.'}</h2>
          <p className="case-section-intro">{highlights.response}</p>
          <div className="case-before-after"><div><p className="case-eyebrow">Existing workflow</p><p>{highlights.before}</p></div><div><p className="case-eyebrow">Proposed experience</p><p>{highlights.after}</p></div></div>
          <h3 className="case-small-title">The core journey</h3>
          <ol className="case-journey">{study.journey.map((step,index)=><li key={step}><span>{String(index+1).padStart(2,'0')}</span><p>{step}</p></li>)}</ol>
          {study.wireframes&&<p>{study.wireframes}</p>}
          <div className="case-design-goals"><p className="case-eyebrow">Design priorities</p><ul>{study.goals.map(goal=><li key={goal}>{goal}</li>)}</ul></div>
        </section>
        <section className="case-chapter" ref={el=>sections.current.design=el}>
          <p className="case-eyebrow">03 / The experience</p>
          <h2>{isCarto?'From a meal idea to a better-planned trip.':'A clearer place to start the school day.'}</h2>
          {isCarto?<div className="case-feature-stories">{screens.map((screen,index)=><div className="case-feature" key={screen.label}><figure><Phone screen={screen}/><figcaption>{screen.label}</figcaption></figure><div><p className="case-eyebrow">The interface / 0{index+1}</p><h3>{screen.title}</h3><p>{screen.description}</p></div></div>)}</div>:<figure className="case-prototype"><iframe src={study.figmaEmbed} title="ClassMail interactive MVP prototype" loading="lazy" allowFullScreen/><figcaption>Explore the interactive ClassMail prototype. <a href={study.figmaLink} target="_blank" rel="noopener noreferrer">Open in Figma ↗</a></figcaption></figure>}
          <h3 className="case-small-title">Decisions behind the design</h3>
          <div className="case-decision-list">{study.decisions.map((decision,index)=><div key={decision.title}><span>0{index+1}</span><div><h3>{decision.title}</h3><p>{decision.text}</p></div></div>)}</div>
          <div className="case-constraints"><p className="case-eyebrow">Working within constraints</p><ul>{study.constraints.map(item=><li key={item}>{item}</li>)}</ul></div>
        </section>
        <section className="case-chapter" ref={el=>sections.current.reflection=el}>
          <p className="case-eyebrow">04 / Outcome & reflection</p>
          <h2>{isCarto?'A proof of concept. A foundation to build on.':'An interactive MVP, with the next questions in view.'}</h2>
          <p className="case-section-intro">{study.outcome}</p>
          <div className="case-validation"><h3>{isCarto?'What the proof of concept established':'What the survey tells us'}</h3><p>{highlights.validation}</p></div>
          {study.reflection&&<div className="case-reflection"><p className="case-eyebrow">What I took away</p><p>{study.reflection}</p></div>}
          <h3 className="case-small-title">Where it goes next</h3><ul className="case-next-steps">{study.nextSteps.map(step=><li key={step}>{step}</li>)}</ul>
        </section>
        <footer className="case-reader-footer"><div><p className="case-eyebrow">Thanks for reading</p><h2>{study.name}<span>.</span></h2></div><div><a href={study.figmaLink} target="_blank" rel="noopener noreferrer">Explore the design <ArrowUpRight size={17}/></a>{study.link&&<a href={study.link} target="_blank" rel="noopener noreferrer">View project <ArrowUpRight size={17}/></a>}<button type="button" onClick={onClose}><ArrowLeft size={17}/> Back to projects</button></div></footer>
      </div>
    </article>
  </section>;
});

export default CaseStudyReader;
