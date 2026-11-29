import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import useMotionPreference from '../components/useMotionPreference';
import SectionHeading from '../components/SectionHeading';
const alumniGuidanceImg = "/media/alumini career guidance.jpeg";
const cProgrammingVideo = "/media/c programming.ad66e35a6fd6233abdf7.mp4";
const juryImg = "/media/jury.jpeg";
const tutorImgOne = "/media/tutor1.jpeg";
const tutorImgTwo = "/media/tutor2.jpeg";
const zohoSessionImg = "/media/zoho session.jpeg";

const highlights = [
  { value: "100+", label: "Students mentored" },
  { value: "3 yrs", label: "Part-time tutoring" },
  { value: "C / Cloud", label: "Technical sessions" },
  { value: "Career", label: "Guidance and mentoring" },
];

const sessions = [
  {
    type: "Guest Lecture",
    title: "Guest Lecturer - C Programming",
    place: "Dr. N.G.P Institute of Technology",
    text: "Ran a three-hour C programming session, from fundamentals through intermediate topics, with quizzes.",
    media: [
      {
        type: "video",
        src: cProgrammingVideo,
        label: "C programming guest lecture recording",
      },
    ],
  },
  {
    type: "Placement Prep",
    title: "Zoho Round 1 Preparation Session",
    place: "Codex",
    text: "Covered Zoho's first-round format, problem-solving patterns and ways to practise.",
    media: [{ type: "image", src: zohoSessionImg, label: "Zoho preparation session" }],
  },
  {
    type: "Career Guidance",
    title: "Alumni Career Guidance",
    place: "SNS College of Technology",
    text: "Discussed cloud, cybersecurity and software roles with students, and how to build relevant skills.",
    media: [{ type: "image", src: alumniGuidanceImg, label: "Alumni career guidance" }],
  },
  {
    type: "Evaluation",
    title: "Cybersecurity Hackathon Jury",
    place: "SNS College of Technology",
    text: "Reviewed student cybersecurity projects as a hackathon jury member.",
    media: [{ type: "image", src: juryImg, label: "Cybersecurity hackathon jury" }],
  },
];

const teachingTracks = [
  {
    title: "Part-time Tutor",
    meta: "Murugan Tuition Center / 3 Years",
    text: "Taught Computer Science and Chemistry to Classes 6–12 over three years.",
    images: [
      { src: tutorImgOne, alt: "Part-time tutoring session" },
      { src: tutorImgTwo, alt: "Student mentoring and tutoring" },
    ],
  },
  {
    title: "Udemy courses",
    meta: "Cloud, cybersecurity, and programming guidance",
    text: "My Udemy instructor profile has the current course list and enrolment details.",
    cta: "View Udemy Profile",
    href: "https://www.udemy.com/user/vinodh-kumarr/",
  },
];


export default function Instructor(){const ref=useRef(null);const reduced=useMotionPreference();const {scrollYProgress}=useScroll({target:ref,offset:['start end','end start']});const mediaScale=useTransform(scrollYProgress,[0,.4,1],[.88,1,.94]);const mediaY=useTransform(scrollYProgress,[0,1],[75,-45]);const [selected,setSelected]=useState(0);const session=sessions[selected];const media=session.media[0];return <section ref={ref} className="portfolio-section domain-section"><SectionHeading number="05" label="GUEST LECTURES" title="Teaching and mentoring." description="C programming, placement preparation, career guidance, and tutoring students in computer science and chemistry."/><div className="teaching-stats" data-reveal="up">{highlights.map(h=><div key={h.label}><strong>{h.value}</strong><span>{h.label}</span></div>)}</div><div className="teaching-editorial"><motion.div key={selected} initial={reduced?false:{clipPath:"inset(0 100% 0 0)",opacity:.5}} animate={{clipPath:"inset(0 0% 0 0)",opacity:1}} transition={{duration:reduced?0:.65}} className="teaching-media" style={reduced?undefined:{scale:mediaScale,y:mediaY}}>{media.type==='video'?<video key={media.src} poster="/media/guest-lecture-still.jpg" controls preload="none" playsInline aria-label={media.label}><source src={media.src} type="video/mp4"/></video>:<img src={media.src} alt={media.label} loading="lazy"/>}<div><span>{session.type} / {session.place}</span><h3>{session.title}</h3><p>{session.text}</p></div></motion.div><div className="session-list" role="group" aria-label="Teaching sessions" data-reveal="right">{sessions.map((s,i)=><button type="button" key={s.title} onClick={()=>setSelected(i)} aria-pressed={selected===i}><span>0{i+1} / {s.type}</span><strong>{s.title}</strong><small>{s.place}</small><b>↗</b></button>)}</div></div><div className="teaching-tracks">{teachingTracks.map(t=><article key={t.title} data-reveal="up"><span className="section-eyebrow">{t.meta}</span><h3>{t.title}</h3><p>{t.text}</p>{t.images&&<div className="tutor-photos">{t.images.map(i=><img key={i.src} src={i.src} alt={i.alt} loading="lazy"/>)}</div>}{t.href&&<a href={t.href} target="_blank" rel="noopener noreferrer">{t.cta} ↗</a>}</article>)}</div></section>}
