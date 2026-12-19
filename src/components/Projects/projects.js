import React, { useEffect, useRef, useState } from "react";
import "./projects.css";
import { createPortal } from "react-dom";


import CaseStudyReader, {PhoneGroup} from "./CaseStudyReader";
import "./project-showcase.css";


import nav from "../../assets/navigator.png";
import uffsa from "../../assets/uffsa.png";
import centsible from "../../assets/centsible.jpg";
import ldt from "../../assets/ldt.png";
import db from "../../assets/db.png";
import cc from "../../assets/cc.png";
import uweather from "../../assets/uweather.png";
import pickle from "../../assets/pickleportal.png";


const projects = [
    {
        name: "NaviGator",
        description: "UF's autonomous maritime system, built with the Machine Intelligence Laboratory.",
        skills: ["UX Research", "Interaction Design", "Figma"],
        image: nav,
        imagePosition: "center",
        liveLink: "https://navigatoruf.org/",
    },
    {
        name: "PicklePortal",
        description: "An IoT-powered court monitor that helps players check availability, queues, and live court status.",
        skills: ["Figma", "TypeScript", "React", "ESP32"],
        image: pickle,
        imagePosition: "center",
        githubLink: "https://github.com/RJ-Tabelon/PicklePortal"
    },
    {
        name: "UFFSA",
        description: "A website for the Filipino Student Association's events and programs.",
        skills: ["Visual Design", "Figma", "React"],
        image: uffsa,
        imagePosition: "top",
        liveLink: "https://uffsa.net/",
    },
    {
        name: "Centsible",
        description: "A budgeting platform for students.",
        skills: ["Product Design", "Prototyping", "React Native"],
        image: centsible,
        githubLink: "https://github.com/lynettehemingway/centsible"
    },
    {
        name: "uweather ☁",
        description: "Year-over-year weather comparisons that make long-term climate trends easier to see.",
        skills: ["Data Visualization", "UX Design", "C++"],
        image: uweather,
        githubLink: "https://github.com/NivedhaaS/uweather"
    },
    {
        name: "Deadbeat",
        description: "An original pixel-art horror game where rhythm mechanics build tension and trigger scares.",
        skills: ["Game UX", "Visual Design", "Unity"],
        image: db,
        githubLink: "https://github.com/TiniToni/winghacks2025"
    },
    {
        name: "CostCompass",
        description: "Compare the cost of living across the US using census data.",
        skills: ["Information Architecture", "Map UX", "Figma"],
        image: cc,
        githubLink: "https://github.com/CloudRazerz/CostCompass"
    },
    {
        name: "Lion Dance Team",
        description: "A website for the UF Lion Dance Team, showcasing their performances, history, and community.",
        skills: ["UI Design", "Prototyping", "JS"],
        image: ldt,
        liveLink: "https://www.ufldt.com/"
    }
];

const caseStudies = [
  {
    name: 'CARTograph',
    note: 'Esri hackathon · 2nd place',
    summary: 'Is a cheaper grocery store worth the extra drive? I designed a way to compare the cost of a shopping list with the time and gas it takes to get there.',
    figmaLink: 'https://www.figma.com/design/XistMiifyOV3QTsQ6Caufa/cartograph?node-id=0-1&p=f&t=yQQsfgHBFYQhmXn6-0',
    link: 'https://devpost.com/software/cartograph',
    intro: 'I designed the mobile app for our Esri hackathon team. My teammates built the routing tools, the shopping assistant and the price comparison behind it.',
    story: [
      {
        title: 'Would you make a second stop?',
        paragraphs: [
          'Say the milk is cheaper across town. If you’re already headed that way, you might pick it up there. If you have to drive another twenty minutes, you might skip it. A list of stores sorted by price can’t tell you much about that choice.',
          'I started by mapping out how someone goes from a grocery list to a route. The awkward part was switching between store prices and a map while trying to remember which items were cheaper where.'
        ]
      },
      {
        title: 'Why the map sits next to the prices',
        paragraphs: [
          'On the home screen, you can build a list or import a recipe. I put recent trips just below the map so you can start with last week’s groceries when you’re buying the same things again.',
          'In the map view, each store has a distance and an estimated savings amount. You can see where the store is while you compare the numbers. That’s the moment I wanted to make easier.'
        ]
      },
      {
        title: 'What we could test in Redlands',
        paragraphs: [
          'Our team built a working demo for Redlands, California, and placed second at the Esri hackathon. We used a sample of grocery prices because we couldn’t get reliable live prices from every store.',
          'The part I’d test next is the recommendation itself. I’d give shoppers the same list and two routes, then ask which one they’d take. I’m curious how much they’d need to save before an extra stop felt worthwhile.'
        ]
      }
    ]
  },
  {
    name: 'Digital Closet',
    slug: 'digital-closet',
    note: 'The Dressing Room · Sole designer',
    summary: 'I designed The Dressing Room from start to finish. It lets you recreate an outfit you’ve saved using clothes you already own.',
    site: 'https://dressing-room-theta.vercel.app/',
    intro: 'I designed every screen in The Dressing Room, from adding the first piece of clothing to saving a complete outfit.',
    story: [
      {title: 'Starting with a photo', paragraphs: [
        'Sometimes you know exactly how you want an outfit to feel, but you don’t own the pieces in the photo. I put “Recreate a look” at the top of Home so you can start with that photo and look for a match in your closet.'
      ]},
      {title: 'What I own and what I want', paragraphs: [
        'I kept the wishlist separate from the closet. When I’m putting an outfit together, I want to know what I can actually wear today. If I’m missing a piece, I can save it for later.'
      ]},
      {title: 'An outfit worth repeating', paragraphs: [
        'I wanted saved looks to be easy to recognize without opening each one. The previews show the pieces together, so you can pick out a familiar combination by its shapes and colors.'
      ]}
    ]
  },
  {
    name: 'ClassMail',
    note: 'Two-week design project · Team of five',
    summary: 'A lab report reminder can get buried between campus newsletters. I helped design an inbox where students can check what’s due without opening every message.',
    figmaLink: 'https://www.figma.com/proto/FLob460o8DWzCK0HrIhopz/Minimum-Viable-Product?node-id=1-6&t=cwzKIRnFokg0UOys-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A5',
    figmaEmbed: 'https://embed.figma.com/proto/FLob460o8DWzCK0HrIhopz/Minimum-Viable-Product?node-id=1-6&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A5&embed-host=share',
    intro: 'Five of us spent two weeks designing a student inbox. I worked on the dashboard, using our survey responses to figure out which details students needed to see before opening a message.',
    story: [
      {
        title: 'Where did I see that due date?',
        paragraphs: [
          'A professor might post an assignment in Canvas and send a reminder by email. A few days later, you remember the reminder, but you still have to figure out where to look for the deadline.',
          'In our survey, 62.5% of students said they sometimes or often missed important messages or deadlines. That made us look closely at what the subject line leaves out.'
        ]
      },
      {
        title: 'Following one lab report',
        paragraphs: [
          'Take the BIO101 lab report in the prototype. In All Mail, it sits right above a campus newsletter. We put the due date under the assignment title so you can tell at a glance that it’s due Wednesday.',
          'Tap Deadlines and the newsletters drop out. Open the report and you’ll see how many days you have left, the late policy and a link back to Canvas. That’s where you’d still turn in the work.'
        ]
      },
      {
        title: 'Would students actually check it?',
        paragraphs: [
          'In our survey, 87.5% of respondents said they could see themselves using ClassMail. We finished with a clickable Figma prototype. We still had to find out whether it helped anyone catch a deadline they would have missed.',
          'I’d start by asking students to find the next assignment due in a crowded inbox, without pointing out the filters. I’d watch whether they noticed the date in the message list or went straight to Deadlines.'
        ]
      }
    ]
  }
];

const Projects = () => {
    const [selectedStudy, setSelectedStudy] = useState(() => caseStudies.find(study => window.location.hash === '#projects/' + (study.slug || study.name.toLowerCase())) || null);
    const dismissStudy = React.useCallback(() => {
      setSelectedStudy(null);
      if (window.location.hash.startsWith('#projects/')) window.history.replaceState(null, '', '#projects');
    }, []);
    const modalOpen = Boolean(selectedStudy);
    const dialogRef = useRef(null);

    useEffect(() => {
        if (!modalOpen) return undefined;
        const previousOverflow = document.body.style.overflow;
        const trigger = document.activeElement;
        const dialog = dialogRef.current;
        const site = document.querySelector('.atmosphere-site');
        site?.setAttribute('inert', '');
        dialog?.querySelector('button')?.focus({preventScroll:true});
        const closeOnEscape = (event) => {
            if (event.key === "Escape") { dismissStudy(); }
            if (event.key === "Tab" && dialog) {
                const items = [...dialog.querySelectorAll('button, a[href], iframe')];
                const first = items[0];
                const last = items[items.length - 1];
                if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
                else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
            }
        };
        document.body.style.overflow = "hidden";
        document.addEventListener("keydown", closeOnEscape);


    return () => {
            document.body.style.overflow = previousOverflow;
            site?.removeAttribute('inert');
            if (trigger?.isConnected && trigger !== document.body) trigger.focus({preventScroll: true});
            else document.getElementById('projects-title')?.focus({preventScroll: true});
            document.removeEventListener("keydown", closeOnEscape);
        };
    }, [modalOpen, selectedStudy, dismissStudy]);

    return (
    <section id="projects" className="project-studio" aria-labelledby="projects-title">
      <div className="projContent">
        <div className="folio">
          <h1 id="projects-title" tabIndex={-1}>Projects</h1>
          {caseStudies.map(study => {
            return <article className="feature-story" key={study.name}>
              <div className="feature-copy">
                <span className="folio-note">{study.note}</span>
                <h2>{study.name}</h2>
                <p>{study.summary}</p>
                <button type="button" aria-label={'View '+study.name+' project'} onClick={()=>{
                  setSelectedStudy(study);
                  window.history.replaceState(null,'','#projects/'+(study.slug || study.name.toLowerCase()));
                }}>Read case study <span aria-hidden="true">→</span></button>
              </div>
              <div className="feature-art"><PhoneGroup name={study.name}/></div>
            </article>;
          })}
          <h2 className="more-title">More projects</h2>
          {projects.map(project => <details key={project.name} name="portfolio-index" className="index-entry">
            <summary><strong>{project.name}</strong><span>{project.skills[0]}</span><i aria-hidden="true"/></summary>
            <div className="entry-content">
              <img loading="lazy" src={project.image} alt={project.name+' preview'}/>
              <div><p>{project.description}</p>
                <a href={project.liveLink || project.githubLink} target="_blank" rel="noopener noreferrer">
                  {project.liveLink ? 'Visit website' : 'View on GitHub'} ↗
                </a>
              </div>
            </div>
          </details>)}
        </div>
            {selectedStudy && createPortal(<CaseStudyReader ref={dialogRef} study={selectedStudy} onClose={dismissStudy} />, document.body)}
        </div>
    </section>
    );
};

export default Projects;
