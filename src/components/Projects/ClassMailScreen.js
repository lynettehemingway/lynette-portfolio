import React from 'react';

// Static, scalable previews of the three states in the ClassMail prototype.
const subjects = {
  BIO101: ['#a2e0f4', 'M-8 11H8 M0 11V7 M-8 6H10 M-6 5Q-13 -3 -5 -7L-2 -3 M-3 -10L2 -12L6 -3L1 -1Z M4 0L5 2'],
  PSY110: ['#d190ff', 'M-7 12V5A11 11 0 1 1 10 -3L12 2H8V7H2V12 M-4 -2A3 3 0 1 1 2 -2A3 3 0 1 1 -4 -2 M-1 -7V-6M-1 2V3M-6 -2H-5M3 -2H4'],
  MAC1105: ['#ff7979', 'M-11 10Q-7 13 -6 8L-3 -8Q-2 -13 2 -11 M-9 -3H0 M1 -4L10 6M1 6L10 -4'],
  'Campus Newsletter': ['#d6ff78', 'M-10 -7H10V8H-10Z M-10 -3H10M-10 1H10M-4 1V8 M-9 -10V-7M-3 -10V-7M3 -10V-7M9 -10V-7']
};
const lab = ['BIO101','Lab Report','Due: Wednesday, 03/11/26'];
const paper = ['PSY110','Case Study Paper','Due: Thursday, 03/12/26'];
const news = ['Campus Newsletter','Weekly Updates','Events, Resources, & More!'];
const review = ['MAC1105','Exam Review Session Hours','On Friday, 03/13/26',true];
const exam = ['MAC1105','Midterm Exam','Due: Monday, 03/16/26',true];
const inbox = [lab,news,paper,news,review,exam,news];
const deadlines = [lab,paper,review,exam,['PSY110','Research Study','Due: Thursday, 03/12/26',true]];

function Badge({subject}) {
  const [color,path] = subjects[subject];
  return <g transform="translate(32 30)">
    <circle r="20" fill={color}/>
    <path d={path} stroke="#272529" strokeWidth="2.7" fill="none" strokeLinejoin="round"/>
  </g>;
}

function Message({row,offset,highlight}) {
  const [subject,title,date,secondary] = row;
  const newsletter = row === news;
  return <g transform={'translate(0 '+offset+')'}>
    {highlight && <rect width="268" height="61" fill="#ebeaff"/>}
    <path d="M0 0H268" stroke="#bebebe" strokeWidth=".8"/>
    <Badge subject={subject}/>
    <text x="64" y="21" fontWeight="bold">{subject}</text>
    {!newsletter && <circle cx={subject === 'MAC1105'?108:98} cy="18" r="4.5" fill={secondary?'#ffb84f':'#fa6363'}/>}
    <text x="250" y="21" textAnchor="end">9:33 AM</text>
    <text x="64" y="34" fontStyle="italic">{title}</text>
    {!newsletter && <path d="M68 38a3.5 3.5 0 1 1-.1 0M68 39v3h2" fill="none" stroke="#272529" strokeWidth=".8"/>}
    <text x={newsletter?64:75} y="45" fontSize="8.5">{date}</text>
    <path d="M244 39l5 5-5 5" stroke="#999" fill="none"/>
  </g>;
}

function Assignment() {
  return <>
    <path d="M0 78H268" stroke="#ccc"/>
    <text x="13" y="95" fontSize="12" fontWeight="bold">BIO101 - Lab Report 1 Due Soon</text>
    <g transform="translate(0 95)"><Badge subject="BIO101"/></g>
    <text x="64" y="112" fontStyle="italic">From Canvas</text>
    <text x="64" y="124">◷ Due: Wednesday, 03/11/26</text>
    <text x="64" y="136">9:33 AM</text>
    <text fontSize="11.5">
      <tspan x="25" y="180">Your assignment “Lab Report 1” from</tspan>
      <tspan x="25" dy="13">BIO101 is due this Wednesday.</tspan>
      <tspan x="25" dy="25">You have <tspan fontWeight="bold">2 days</tspan> to complete it.</tspan>
      <tspan x="25" dy="25">Please submit it on time to avoid any late</tspan>
      <tspan x="25" dy="13">penalties.</tspan>
      <tspan x="25" dy="25">BIO101 has a strict policy of 20%</tspan>
      <tspan x="25" dy="13">deduction per day on any submitted</tspan>
      <tspan x="25" dy="13">assignments.</tspan>
      <tspan x="25" dy="25">To access the assignment, please click the</tspan>
      <tspan x="25" dy="13">link below to be redirected to Canvas.</tspan>
    </text>
    <rect x="75" y="384" width="118" height="25" rx="13" fill="#eee"/>
    <text x="134" y="400" fontSize="8" fill="#666" textAnchor="middle">View Assignment on Canvas</text>
    <g transform="translate(134 461)" fill="#df3828">
      {Array.from({length:8},(_,i)=><g key={i} transform={'rotate('+i*45+')'}><circle cy="-13" r="2.4"/><path d="M-8 -23Q0 -7 8 -23Q0 -26 -8 -23"/></g>)}
    </g>
    <text x="134" y="516" fontSize="28" textAnchor="middle" fill="#9da5a7">canvas</text>
    <text x="134" y="526" fontSize="5" letterSpacing="1" textAnchor="middle" fill="#888">BY INSTRUCTURE</text>
  </>;
}

export default function ClassMailScreen({view,label}) {
  const detail = view === 'report';
  const classes = view === 'classes';
  const filtered = view === 'deadlines';
  return <svg className="mail-screen" viewBox="0 0 268 582" role="img" aria-label={label} fontFamily="Arial, sans-serif" fontSize="9" fill="#151515">
    <rect width="268" height="582" fill="white"/>
    <path d="M21 22h12M21 26h12M21 29h12" stroke="currentColor" color="#222" strokeWidth="1.5"/>
    {detail && <g><circle cx="32" cy="53" r="13" fill="#eee"/><path d="M26 53h12m-7 -5-5 5 5 5" fill="none" stroke="#111" strokeWidth="1.5"/></g>}
    <g transform={detail?'translate(64 41)':'translate(20 41)'}>
      <rect width={detail?178:199} height="25" rx="13" fill="#ededed"/>
      <circle cx="13" cy="11" r="3" stroke="#222" fill="none"/>
      <path d="M15 13l4 4" stroke="#222"/>
      <text x="24" y="16">Search</text>
    </g>
    {detail ? <Assignment/> : <>
      <path d="M226 49h16M229 53h10M232 57h4" stroke="#222" strokeWidth="1.8"/>
      {['All Mail','Classes','Deadlines','Other'].map((tab,i)=>{
        const active = i === (filtered?2:classes?1:0);
        const width = [58,42,49,34][i];
        return <g key={tab} transform={'translate('+[20,82,128,181][i]+' 76)'}>
          <rect width={width} height="25" rx="13" fill={active?'#897aff':'#ececec'}/>
          <text x={width/2} y="16" textAnchor="middle" fill={active?'white':'#555'} fontSize="8.5">{tab}</text>
        </g>;
      })}
      {!filtered && !classes && <g><rect x="20" y="118" width="230" height="35" rx="18" fill="#ebeaff"/><text x="34" y="139">2 New Deadlines</text><text x="198" y="139">See More</text></g>}
      {(classes?[lab,paper,exam]:filtered?deadlines:inbox).map((row,i)=><Message key={i} row={row} offset={(filtered||classes?121:168)+i*61} highlight={filtered && i<2}/>)}
      <g transform="translate(227 525)">
        <circle r="23" fill="#cfc8ff"/>
        <path d="M-2 10H-9V-11H1L7 -5H1V-11M0 11l2 -5 8 -8 3 3-8 8Z" stroke="#161616" strokeWidth="2" fill="none"/>
      </g>
    </>}
  </svg>;
}
