import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import useMotionPreference from '../components/useMotionPreference';
import { siteLinks } from '../siteLinks';
import Image from 'next/image';

export default function Learning(){
  const ref=useRef(null),dialog=useRef(null),video=useRef(null);const [open,setOpen]=useState(false);const reduced=useMotionPreference();
  const {scrollYProgress}=useScroll({target:ref,offset:['start end','end start']});
  const y=useTransform(scrollYProgress,[0,1],[70,-45]);
  const rotateY=useTransform(scrollYProgress,[0,.5,1],[-22,0,7]);
  const lessonProgress=useTransform(scrollYProgress,[.15,.75],[0,1]);
  useEffect(()=>{if(open)dialog.current.showModal();else{video.current?.pause();dialog.current.close();}},[open]);
  return <section id="courses" ref={ref} className="studio-learning studio-section"><div className="studio-wrap learning-layout">
    <motion.div className="learning-cover" style={reduced?undefined:{y,rotateY,transformPerspective:1000}}>
      <div className="learning-photo"><Image src="/media/tutor1.jpeg" alt="Vinodh teaching a student at a classroom blackboard" fill sizes="(max-width: 760px) 90vw, 45vw"/><div className="learning-cover-meta"><span>IN THE CLASSROOM / VINODH</span><span>01 — 03</span></div><span className="learning-photo-caption">PROGRAMMING / TUTORING / MENTORING</span></div>
      <div className="learning-cover-bottom"><span>TEACHING & CONTENT</span><h3>C programming.<br/><em>Explained live.</em></h3><div className="lesson-progress" aria-hidden="true"><motion.i style={{scaleX:reduced?1:lessonProgress}}/><span>EXPLAIN</span><span>PRACTISE</span><span>BUILD</span></div><button type="button" onClick={()=>setOpen(true)} aria-label="Watch a teaching clip"><span>▶</span> Watch a teaching clip</button></div>
    </motion.div>
    <div className="learning-copy" data-reveal="up"><span className="studio-kicker">04 / TEACHING & CONTENT</span><h2>Guest lectures.<br/><em>Online lessons.</em></h2><p>I teach programming through examples and exercises, including live guest lectures and three years of tutoring.</p><p>My Udemy instructor profile is linked below. I’m preparing teaching videos for YouTube.</p><a href={siteLinks.udemy} className="studio-button" target="_blank" rel="noopener noreferrer">Visit my Udemy profile <span>↗</span></a><div className="learning-footnote"><span>FROM THE CLASSROOM</span><p>I’ve mentored 100+ students in programming, project work and career preparation. You can watch a clip from my C programming guest lecture here.</p></div></div>
  </div><dialog ref={dialog} className="teaching-dialog" aria-label="C programming guest lecture" onCancel={()=>setOpen(false)} onClose={()=>setOpen(false)} onClick={event=>{if(event.target===dialog.current)setOpen(false);}}><div><button type="button" autoFocus onClick={()=>setOpen(false)} aria-label="Close teaching clip">Close ×</button><video ref={video} poster="/media/guest-lecture-still.jpg" controls playsInline preload="none" aria-label="C programming guest lecture"><source src="/media/c programming.ad66e35a6fd6233abdf7.mp4" type="video/mp4"/></video><p>C programming guest lecture · Dr. N.G.P Institute of Technology</p></div></dialog></section>;
}
