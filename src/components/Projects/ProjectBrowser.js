import MoonLake from './MoonLake';
import React, {forwardRef, useEffect, useImperativeHandle, useRef, useState} from 'react';
import {Desktop, FileText, GameController, Globe, TShirt, Boat, TennisBall, Coins, CloudSun, MusicNotes, MapPin, Envelope, ShoppingCart, Users, Flower, X, Minus, Square, ArrowsOut, ArrowUpRight, ArrowLeft, SquaresFour} from '@phosphor-icons/react';
import './project-browser.css';

const iconColors=['#a8c4dd','#d8b6cf','#c4d0a0','#d3bf8f','#b2c9da','#dfb69c','#b7cca5','#cbbdde','#e2c89e','#a8c5c1','#c3b3d1','#d9bd9f'];
function ProjectIcon({project,size=31}) {
  const icons={'Digital Closet':TShirt,'Gleep Glorp':GameController,NaviGator:Boat,PicklePortal:TennisBall,UFFSA:Users,Centsible:Coins,'uweather ☁':CloudSun,Deadbeat:MusicNotes,CostCompass:MapPin,'Lion Dance Team':Flower,ClassMail:Envelope,CARTograph:ShoppingCart};
  const Icon=icons[project.name]||Globe;
  return <Icon size={size} weight="duotone"/>;
}

const ProjectBrowser=forwardRef(function ProjectBrowser({projects,onOpenStudy},ref){
  const [windows,setWindows]=useState([]);
  const [startOpen,setStartOpen]=useState(false);
  const [clock,setClock]=useState(()=>new Date());
  const root=useRef(null),surface=useRef(null),zIndex=useRef(1),drag=useRef(null);
  useEffect(()=>{const timer=setInterval(()=>setClock(new Date()),30000);return()=>clearInterval(timer);},[]);
  const focus=id=>setWindows(items=>items.map(item=>item.id===id?{...item,z:++zIndex.current,minimized:false}:item));
  const open=project=>{
    setStartOpen(false);
    const width=surface.current?.clientWidth||1000;
    setWindows(items=>{
      const existing=items.find(item=>item.id===project.name);
      if(existing)return items.map(item=>item.id===project.name?{...item,z:++zIndex.current,minimized:false}:item);
      const shift=(items.length%4)*24;
      return [...items,{id:project.name,project,x:Math.max(12,Math.min(285+shift,width-590)),y:14+shift/3,z:++zIndex.current,minimized:false,maximized:false,mode:'details'}];
    });
  };
  useImperativeHandle(ref,()=>({open(project){open(project);root.current?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});root.current?.focus({preventScroll:true});}}));
  const update=(id,patch)=>setWindows(items=>items.map(item=>item.id===id?{...item,...patch}:item));
  const close=id=>{setWindows(items=>items.filter(item=>item.id!==id));root.current?.querySelector(`[data-project-name="${id}"]`)?.focus({preventScroll:true});};
  const dragStart=(event,item)=>{
    if(event.target.closest('button')||item.maximized||surface.current.clientWidth<650)return;
    focus(item.id);
    const element=event.currentTarget.closest('.pc-window');
    const bounds=element.getBoundingClientRect();
    drag.current={id:item.id,element,startX:event.clientX,startY:event.clientY,x:element.offsetLeft,y:element.offsetTop,maxX:Math.max(0,surface.current.clientWidth-bounds.width),maxY:Math.max(0,surface.current.clientHeight-bounds.height)};
    event.currentTarget.setPointerCapture(event.pointerId);
    event.preventDefault();
  };
  const dragMove=event=>{
    const value=drag.current;if(!value)return;
    value.nextX=Math.max(0,Math.min(value.maxX,value.x+event.clientX-value.startX));
    value.nextY=Math.max(0,Math.min(value.maxY,value.y+event.clientY-value.startY));
    value.element.style.left=`${value.nextX}px`;value.element.style.top=`${value.nextY}px`;
  };
  const dragEnd=()=>{const value=drag.current;if(!value)return;update(value.id,{x:value.nextX??value.x,y:value.nextY??value.y});drag.current=null;};
  const visible=windows.filter(item=>!item.minimized);
  const active=visible.reduce((best,item)=>!best||item.z>best.z?item:best,null)?.id;
  return <section className="project-pc" ref={root} tabIndex={-1} aria-label="Project desktop">
    <header className="pc-monitor-label"><span><Desktop size={15} weight="duotone"/> Lynette’s desktop</span><button disabled={!visible.length} type="button" onClick={()=>setWindows(items=>items.map((item,index)=>({...item,x:Math.max(8,Math.min(285+index*18,(surface.current?.clientWidth||1000)-590)),y:12+(index%5)*6,maximized:false})))}>Arrange windows <SquaresFour size={13}/></button></header>
    <div className="pc-monitor">
      <div className="pc-screen">
        <div className="pc-desktop" ref={surface} onKeyDown={event=>{if(event.key==='Escape')setStartOpen(false);}}>
          <MoonLake/>
          <div className="pc-desktop-icons" aria-label="Project shortcuts">{projects.map((project,index)=><button type="button" className="pc-shortcut" key={project.name} data-project-name={project.name} onClick={()=>open(project)} aria-label={`Open ${project.name}`}><span className="pc-shortcut-art" style={{color:iconColors[index%iconColors.length]}}><ProjectIcon project={project}/><span className="pc-shortcut-arrow" aria-hidden="true">↗</span></span><span>{project.name}</span></button>)}</div>
          {windows.map(item=><section key={item.id} className={`pc-window${item.maximized?' is-maximized':''}${active===item.id?' is-front':''}`} style={{left:item.x,top:item.y,zIndex:item.z,display:item.minimized?'none':undefined}} aria-label={`${item.id} project window`} onPointerDown={()=>{if(active!==item.id)focus(item.id);}}>
            <header className="pc-window-titlebar" onPointerDown={event=>dragStart(event,item)} onPointerMove={dragMove} onPointerUp={dragEnd} onPointerCancel={dragEnd}>
              <span>{item.project?<ProjectIcon project={item.project} size={15}/>:<FileText size={15} weight="duotone"/>}{item.id}</span>
              <div><button type="button" aria-label={`Minimize ${item.id}`} onClick={()=>update(item.id,{minimized:true})}><Minus size={13}/></button><button type="button" aria-label={`${item.maximized?'Restore':'Maximize'} ${item.id}`} onClick={()=>update(item.id,{maximized:!item.maximized})}>{item.maximized?<ArrowsOut size={12}/>:<Square size={11}/>}</button><button type="button" aria-label={`Close ${item.id}`} onClick={()=>close(item.id)}><X size={13} weight="bold"/></button></div>
            </header>

              <div className="pc-window-menubar"><span>{item.project.study?'Case study':item.project.liveLink?'Website':'Project'}</span><a href={item.project.destination} target="_blank" rel="noopener noreferrer">Open in new tab <ArrowUpRight size={12}/></a></div>
              {item.mode==='live'?<div className="pc-window-live"><div className="pc-addressbar"><button type="button" aria-label={`Back to ${item.id} details`} onClick={()=>update(item.id,{mode:'details'})}><ArrowLeft size={14}/></button><span>{item.project.liveLink||'figma.com'}</span></div><iframe title={`${item.id} live project`} src={item.project.liveLink||item.project.study.figmaEmbed} sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-downloads"/></div>:<div className="pc-window-content"><div className="pc-project-art"><img src={item.project.image} alt={`${item.id} project preview`} loading="lazy"/></div><div className="pc-project-details"><h3>{item.id}</h3><p>{item.project.description}</p><div className="pc-project-tags">{item.project.skills.map(skill=><span key={skill}>{skill}</span>)}</div><div className="pc-project-actions">{item.project.study&&<button type="button" onClick={()=>onOpenStudy(item.project.study)}>Read case study</button>}{(item.project.liveLink&&item.id!=='NaviGator'||item.project.study?.figmaEmbed)&&<button type="button" onClick={()=>update(item.id,{mode:'live',z:++zIndex.current})}>View {item.project.liveLink?'website':'prototype'}</button>}<a href={item.project.destination} target="_blank" rel="noopener noreferrer">{item.project.githubLink?'View code':item.project.liveLink?'Open website':'Open project'} <ArrowUpRight size={13}/></a></div></div></div>}
              <footer className="pc-window-status"><span>{item.mode==='live'?'Live view':item.project.skills[0]}</span><span>{String(projects.findIndex(project=>project.name===item.id)+1).padStart(2,'0')} / {projects.length}</span></footer>

          </section>)}
        </div>
        <footer className="pc-taskbar"><div className="pc-start-wrap"><button className="pc-start-button" type="button" aria-expanded={startOpen} onClick={()=>setStartOpen(value=>!value)}><Desktop size={18} weight="duotone"/> Start</button>{startOpen&&<div className="pc-start-menu"><div className="pc-start-menu-title">Lynette Hemingway</div><div>{projects.map(project=><button type="button" key={project.name} onClick={()=>open(project)}><ProjectIcon project={project} size={19}/><span>{project.name}</span></button>)}</div></div>}</div><div className="pc-task-items" aria-label="Open project windows">{windows.map(item=><button type="button" key={item.id} aria-pressed={!item.minimized&&active===item.id} onClick={()=>{if(!item.minimized&&active===item.id)update(item.id,{minimized:true});else focus(item.id);}}><FileText size={13}/><span>{item.id}</span></button>)}</div><time className="pc-clock" dateTime={clock.toISOString()}>{clock.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})}</time></footer>
      </div>
      <div className="pc-monitor-chin"><span></span><span className="pc-power-light" aria-label="Computer on"/></div>
    </div>
  </section>;
});
export default ProjectBrowser;
