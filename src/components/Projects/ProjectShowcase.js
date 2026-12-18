import React from 'react';
import cartographLogin from '../../assets/cartograph/login.png';
import cartographHome from '../../assets/cartograph/home.png';
import cartographMap from '../../assets/cartograph/map.png';

const cartographScreens = [
  {image: cartographLogin, label: 'CARTograph login screen', framed: true},
  {image: cartographHome, label: 'CARTograph home screen'},
  {image: cartographMap, label: 'CARTograph map and nearby stores screen'},
];

const scenes = {
  CARTograph: ['mint', 'phones'],
  ClassMail: ['lilac', 'art'],
  'Digital Closet': ['sand', 'art'],
  'Gleep Glorp': ['space', 'game'],
  NaviGator: ['blue', 'browser'],
  PicklePortal: ['mint', 'browser'],
  UFFSA: ['peach', 'browser'],
  Centsible: ['butter', 'browser'],
  'uweather ☁': ['blue', 'browser'],
  Deadbeat: ['space', 'game'],
  CostCompass: ['lilac', 'browser'],
  'Lion Dance Team': ['sand', 'browser'],
};

export default function ProjectShowcase({project}) {
  const [color, kind] = scenes[project.name] || ['mint', 'browser'];
  const image = (decorative = false) => <img src={project.image} alt={decorative ? '' : `${project.name} preview`} loading="lazy" style={{objectPosition: project.imagePosition || 'center'}} />;
  if (kind !== 'phones') return <div className="studio-preview project-image-preview"><img src={project.image} alt={`${project.name} preview`} loading="lazy" style={{objectPosition:project.imagePosition||'center'}}/></div>;
  return <div className={`studio-preview showcase showcase--${color} showcase--${kind}`}>
    <span className="showcase-orbit" aria-hidden="true" />
    {kind === 'phones' ? <div className="showcase-devices">
      {cartographScreens.map((screen, number) => <div className={`showcase-phone showcase-phone--${number}${screen.framed ? ' showcase-phone--framed' : ''}`} key={screen.label}>
        <div className="showcase-phone-screen"><img src={screen.image} alt={screen.label} loading="lazy" /></div>{!screen.framed && <span className="showcase-island" aria-hidden="true" />}
      </div>)}
    </div> : kind === 'art' ? <div className="showcase-art">{image()}</div> : <div className="showcase-browser">
      <div className="showcase-browser-bar" aria-hidden="true"><i/><i/><i/><span>{project.name}</span></div>
      <div className="showcase-browser-screen">{image()}</div>
    </div>}
    <span className="showcase-caption" aria-hidden="true">{kind === 'phones' ? 'MOBILE APP' : kind === 'art' ? 'DESIGN' : kind === 'game' ? 'GAME' : 'WEBSITE'}</span>
    <span className="showcase-view" aria-hidden="true">View project ↗</span>
  </div>;
}
