import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import useMotionPreference from '../components/useMotionPreference';
import CountUp from '../components/CountUp';
import { siteLinks } from '../siteLinks';

export default function Mentoring() {
  const ref=useRef(null); const reduced=useMotionPreference();
  const {scrollYProgress}=useScroll({target:ref,offset:['start end','end start']});
  const y=useTransform(scrollYProgress,[0,1],[85,-65]);
  const starRotate=useTransform(scrollYProgress,[0,1],[-20,55]);
  const proofY=useTransform(scrollYProgress,[0,1],[55,-25]);
  const rotate=useTransform(scrollYProgress,[0,1],[-10,5]);
  return <section id="mentoring" ref={ref} className="studio-mentoring studio-section"><div className="studio-wrap mentoring-layout">
    <div className="mentoring-copy" data-reveal="up"><span className="studio-kicker">03 / CAREER GUIDANCE ON TOPMATE</span><h2>Career guidance.<br/><em>Book on Topmate.</em></h2><p>Book a one-to-one conversation for career direction, resume feedback or interview practice.</p><p>I’ve mentored 100+ students in programming, projects and career preparation. Bring a question, a job posting or your resume.</p><a href={siteLinks.topmate} className="studio-button" target="_blank" rel="noopener noreferrer">Book a session on Topmate <span>↗</span></a><span className="booking-note">Choose a session and time on Topmate.</span></div>
    <div className="mentoring-board"><motion.div className="mentor-star" aria-hidden="true" style={reduced?undefined:{rotate:starRotate}}>✳</motion.div><motion.div className="session-sheet" style={reduced?undefined:{y,rotate}}><div className="session-sheet-top"><span>CAREER GUIDANCE<br/>ON TOPMATE</span><b>↗</b></div><span className="session-sheet-label">VINODH KUMAR / ON TOPMATE</span><div className="session-options">{[['01','Career direction','Talk through roles and skills to develop.'],['02','Resume review','Review structure and evidence.'],['03','Mock interview','Practise answers and get feedback.']].map(([number,title,copy],i)=><motion.a initial={reduced?{opacity:1,x:0,rotateZ:0}:{opacity:0,x:65,rotateZ:4}} animate={reduced?{opacity:1,x:0,rotateZ:0}:undefined} whileInView={reduced?undefined:{opacity:1,x:0,rotateZ:0}} viewport={{once:true,amount:.7}} transition={{duration:reduced?0:.65,delay:reduced?0:i*.1}} key={number} href={siteLinks.topmate} target="_blank" rel="noopener noreferrer"><span>{number}</span><div><strong>{title}</strong><small>{copy}</small></div><b>↗</b></motion.a>)}</div><div className="sheet-footer"><span>SELECT A SESSION AND TIME</span><i>✳</i></div></motion.div><motion.div className="mentor-proof" style={reduced?undefined:{y:proofY,rotate:-5}}><strong><CountUp value={100} suffix="+"/></strong><span>STUDENTS<br/>MENTORED</span></motion.div></div>
  </div><div className="studio-wrap"><blockquote className="mentor-quote" data-reveal="up"><span className="quote-mark">“</span><p>Gave me a great insight in my resume to get hired</p><footer>M Ganesh <a href={siteLinks.topmate} target="_blank" rel="noopener noreferrer">Review on Topmate ↗</a></footer></blockquote></div></section>;
}
