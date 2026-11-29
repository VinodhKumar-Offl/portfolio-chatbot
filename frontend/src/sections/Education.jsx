import { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import useMotionPreference from '../components/useMotionPreference';
import SectionHeading from '../components/SectionHeading';
const education = [
  {
    
    level: "SSLC",
    institution: "Vimal Jyothi Convent Matric Higher Secondary School",
    location: "Coimbatore, Tamil Nadu",
    score: "94%",
    year: "2018",
  },
  {
    
    level: "HSC",
    institution: "Mani Higher Secondary School",
    location: "Coimbatore, Tamil Nadu",
    score: "86%",
    year: "2020",
  },
  {
    
    level: "Bachelor's Degree - Computer Science",
    institution: "SNS College Of Technology",
    location: "Coimbatore, Tamil Nadu",
    score: "CGPA 9.37",
    year: "2020 - 2024",
  },
];


export default function Education() {
  const ref=useRef(null);
  const reduced=useMotionPreference();
  const {scrollYProgress}=useScroll({target:ref,offset:['start 80%','end 65%']});
  return <section ref={ref} className="portfolio-section domain-section"><SectionHeading number="07" label="EDUCATION" title="Education."/>
    <div className="education-ledger"><motion.i className="education-progress" aria-hidden="true" style={{scaleY:reduced?1:scrollYProgress}}/>{[...education].reverse().map((e,i)=><motion.article key={e.level} initial={reduced?false:{opacity:0,x:40}} whileInView={{opacity:1,x:0}} viewport={{once:true,amount:.3}} transition={{duration:reduced?0:.6,delay:reduced?0:i*.08}}><span>{e.year}</span><div><h3>{e.level}</h3><p>{e.institution}</p><small>{e.location}</small></div><strong>{e.score}</strong></motion.article>)}</div>
  </section>;
}
