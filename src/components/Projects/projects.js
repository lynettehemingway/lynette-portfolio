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
    intro: 'I designed a grocery planner for the Esri hackathon that puts the cost of a shopping list and the drive to each store on the same map.',
    facts: [
      ['My role', 'Product designer · Mobile UI and branding'],
      ['Timeline', 'July 2026 · Esri hackathon'],
      ['Team', 'Design, engineering, GIS and AI']
    ],
    question: 'Would you make a second stop?',
    problem: 'If milk is cheaper across town, I might pick it up on my way home. I probably wouldn’t drive twenty minutes just for milk. When I mapped out that decision, I kept switching between the grocery prices and the route.',
    decision: 'I put distance and estimated savings on the same row so shoppers could weigh the two before choosing a store.',
    detail: {image: 'deals', alt: 'Store listings with distance on the left and estimated savings on the right'},
    walkthrough: 'From a grocery list to a route',
    steps: [
      {label: 'Home', title: 'Start with last week’s groceries', copy: 'I put recent trips just below the map. If you buy the same staples every week, you can start there. For a new meal, you can import a recipe or build a list from scratch.'},
      {label: 'Nearby Deals', title: 'Compare the whole basket', copy: 'A deal on one item can be misleading. I highlighted the estimated savings for the whole list in green and aligned it on the right so it’s easy to compare stores as you scan down the page.'},
      {label: 'Map', title: 'Keep the prices in view', copy: 'The store list stays open beneath the pins. You can check which stop is on your way and still see what you’d save, without keeping those numbers in your head.'}
    ],
    result: 'Second place at Esri',
    outcome: 'I designed 8+ screens in Figma, along with the branding and Carter, our shopping assistant. My teammates built the routing and price comparison tools. Our Redlands demo placed second out of 13 teams.',
    reflection: 'We used sample prices because we couldn’t get reliable live data from every store. I’d like to give shoppers two routes for the same list and find out how much they’d need to save to choose the longer one.'
  },
  {
    name: 'Digital Closet',
    slug: 'digital-closet',
    note: 'The Dressing Room',
    summary: 'I designed The Dressing Room from start to finish. It lets you recreate an outfit you’ve saved using clothes you already own.',
    site: 'https://dressing-room-theta.vercel.app/',
    intro: 'I designed The Dressing Room from start to finish. It’s a way to take an outfit you saved in a photo and recreate it with the clothes in your closet.',
    facts: [
      ['My role', 'Product designer · All screens and interactions'],
      ['Project', 'The Dressing Room'],
      ['Platform', 'Mobile web']
    ],
    question: 'What can I wear from my own closet?',
    problem: 'When I save a photo of an outfit, I usually like the way the pieces work together. A few weeks later, it’s hard to remember which jeans or bag I had in mind when I saved it.',
    decision: 'I wanted to recognize an outfit before opening it, so I designed a preview that shows the pieces together.',
    detail: {image: 'looks', alt: 'Saved looks with a collage of the individual pieces in each outfit'},
    walkthrough: 'Putting a look together',
    steps: [
      {label: 'Home', title: 'Start with a photo', copy: 'I put “Recreate a look” at the top of Home, just above the saved outfits. That gives me two ways to get dressed. I can start with a new photo or go back to a combination I already like.'},
      {label: 'My Clothes', title: 'Find the jeans in the photo', copy: 'I used large photos so I could tell two similar pairs of jeans apart by the wash or the cut. The category filters let me narrow the closet down to bottoms first.'},
      {label: 'Wishlist', title: 'Keep a missing piece for later', copy: 'I gave the wishlist its own tab next to My Clothes. If I save a bag I don’t own yet, it’s still easy to find, and it won’t show up among the clothes I can wear today.'}
    ],
    result: 'A look I can wear again',
    outcome: 'I designed the full flow, from adding a piece and recording its color, size and material to saving a complete outfit. The finished look goes back on Home, where I can find it the next time I’m getting dressed.',
    reflection: 'The question I’d test next is how much detail people are willing to enter. I’d watch someone add five pieces from their closet and see which fields they skip.'
  },
  {
    name: 'ClassMail',
    note: 'Two-week design project · Team of five',
    summary: 'A lab report reminder can get buried between campus newsletters. I helped design an inbox where students can check what’s due without opening every message.',
    figmaLink: 'https://www.figma.com/proto/FLob460o8DWzCK0HrIhopz/Minimum-Viable-Product?node-id=1-6&t=cwzKIRnFokg0UOys-0&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A5',
    figmaEmbed: 'https://embed.figma.com/proto/FLob460o8DWzCK0HrIhopz/Minimum-Viable-Product?node-id=1-6&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A5&embed-host=share',
    intro: 'I designed the dashboard for a student inbox that shows when assignments are due, even if you haven’t opened the email yet.',
    facts: [
      ['My role', 'Product designer · Inbox and dashboard'],
      ['Timeline', 'April 2026 · Two weeks'],
      ['Team', 'Five students']
    ],
    question: 'Where did I see that due date?',
    problem: 'A professor posts an assignment in Canvas and sends a reminder by email. By the time you need the date, the reminder is somewhere between two campus newsletters.',
    decision: 'In our survey, 25 of 40 students said they sometimes or often missed important messages or deadlines. That’s why I wanted students to see due dates right in the message list.',
    detail: {image: 'mail', alt: 'A BIO101 lab report with a Wednesday due date just above the campus newsletter'},
    walkthrough: 'Following one lab report',
    steps: [
      {label: 'All Mail', title: 'See the date in the inbox', copy: 'I gave the course, assignment and due date a line each. Even with a newsletter right below it, you can see that the BIO101 lab report is due Wednesday.'},
      {label: 'Deadlines', title: 'Check what’s due this week', copy: 'The Deadlines filter takes the newsletters out of the list. I kept the same course icons and message layout so the lab report stays recognizable when the list changes.'},
      {label: 'Lab report', title: 'Get back to Canvas', copy: 'Open the reminder and you can see how many days are left and what happens if you submit late. The link takes you straight to the assignment in Canvas, where you turn it in.'}
    ],
    result: 'Would students check it?',
    outcome: 'I built 12+ screens in Figma and tested how students moved between the inbox and deadlines over three iterations. In our survey, 35 of 40 students said they’d consider using ClassMail.',
    reflection: 'I’m still curious whether a student in a hurry would notice the date. I’d give them a full inbox and ask what’s due next, then watch whether they read the message previews or go straight to Deadlines.'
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
                }}>Read case study</button>
              </div>
              <div className="feature-art"><PhoneGroup name={study.name} interactive/></div>
            </article>;
          })}
          <h2 className="more-title">More projects</h2>
          {projects.map(project => <details key={project.name} name="portfolio-index" className="index-entry">
            <summary><strong>{project.name}</strong><span>{project.skills[0]}</span><i aria-hidden="true"/></summary>
            <div className="entry-content">
              <img loading="lazy" src={project.image} alt={project.name+' preview'}/>
              <div><p>{project.description}</p>
                <a href={project.liveLink || project.githubLink} target="_blank" rel="noopener noreferrer">
                  {project.liveLink ? 'Visit website' : 'View on GitHub'}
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
