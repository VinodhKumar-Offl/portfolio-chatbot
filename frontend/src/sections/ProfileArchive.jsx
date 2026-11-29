import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import useMotionPreference from '../components/useMotionPreference';
import Instructor from './Instructor';
import Certifications from './Certifications';
import Education from './Education';
import Awards from './Awards';

const chapters = [
  ['instructor', 'GUEST LECTURES', 'Teaching and mentoring.', Instructor],
  ['certifications', 'CERTIFICATIONS', 'Certifications.', Certifications],
  ['awards', 'AWARDS & RECOGNITION', 'Awards & recognition.', Awards],
  ['education', 'EDUCATION', 'Education.', Education],
];

function ProfileChapter({id, label, title, Component, index}) {
  const ref = useRef(null);
  const reduced = useMotionPreference();
  const {scrollYProgress} = useScroll({target:ref,offset:['start end','end start']});
  const markerX = useTransform(scrollYProgress,[0,.45,1],[-80,0,65]);
  const markerRotate = useTransform(scrollYProgress,[0,1],[-18,18]);
  return <section ref={ref} id={id} className={`profile-chapter profile-chapter-${id}`} aria-labelledby={`${id}-heading`}>
    <div className="profile-chapter-top"><span className="studio-kicker">{String(index+6).padStart(2,'0')} / {label}</span><motion.span className="profile-chapter-marker" aria-hidden="true" style={reduced?undefined:{x:markerX,rotate:markerRotate}}>✳</motion.span></div>
    <h2 id={`${id}-heading`}>{title}</h2>
    <div className="profile-chapter-content"><Component/></div>
  </section>;
}

export default function ProfileArchive(){return <div id="profile" className="studio-archive studio-wrap" aria-label="Teaching, certifications, awards, and education">
  <div className="archive-heading"><span className="studio-kicker">BACKGROUND & CREDENTIALS</span><a href="/VinodhKumar_Resume.pdf" download>Download resume ↗</a></div>
  {chapters.map(([id,label,title,Component],index)=><ProfileChapter key={id} id={id} label={label} title={title} Component={Component} index={index}/>)}
</div>}
