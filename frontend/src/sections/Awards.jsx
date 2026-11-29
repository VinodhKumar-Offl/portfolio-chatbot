import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import useMotionPreference from '../components/useMotionPreference';
import MediaDialog from '../components/MediaDialog';
import { awards } from '../data/evidence';

function AwardMoment({ award, index, onOpen }) {
  const ref = useRef(null);
  const reduced = useMotionPreference();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 95%', 'end 25%'] });
  const y = useTransform(scrollYProgress, [0, .45, 1], [55, 0, -18]);
  const rotate = useTransform(scrollYProgress, [0, .5, 1], [index % 2 ? 3 : -3, 0, index % 2 ? -.6 : .6]);
  const captionY = useTransform(scrollYProgress, [0, .5], [20, 0]);
  return <article ref={ref} className="award-moment">
    <motion.button type="button" className="award-photo" aria-label={`View ${award.title}`} onClick={() => onOpen(award)} style={reduced ? undefined : { y, rotate }}>
      <img src={award.image} alt={award.title} loading="lazy"/><span className="award-photo-open">Open photograph <b>↗</b></span>
    </motion.button>
    <motion.div className="award-caption" style={reduced ? undefined : { y: captionY }}><span className="award-ordinal">0{index + 1}</span><div><span className="award-category">{award.category}</span><h3>{award.title}</h3></div></motion.div>
  </article>;
}

export default function Awards() {
  const [preview, setPreview] = useState(null);
  return <div className="awards-journal">
    <div className="awards-journal-intro"><span>LEADERSHIP · PERFORMANCE · PROFICIENCY</span><p>Four awards and recognitions.</p></div>
    <div className="award-stories">{awards.map((award, index) => <AwardMoment key={award.title} award={award} index={index} onOpen={setPreview}/>)}</div>
    <MediaDialog item={preview} onClose={() => setPreview(null)}/>
  </div>;
}
