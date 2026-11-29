import { motion } from 'framer-motion';
import { siteLinks } from '../siteLinks';
import useMotionPreference from './useMotionPreference';

export default function Footer() {
  const reduced = useMotionPreference();
  return <footer className="studio-footer"><div className="studio-wrap">
    <motion.div className="footer-rule" aria-hidden="true" initial={reduced ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} />
    <div className="footer-main">
      <div className="footer-identity"><a href="#home">Vinodh Kumar R<span>↗</span></a><p>Freelance websites, apps & AI · Guest lectures · Career guidance</p></div>
      <nav aria-label="Social links">{[['LinkedIn',siteLinks.linkedin],['GitHub',siteLinks.github],['Topmate',siteLinks.topmate],['Udemy',siteLinks.udemy]].map(([label,href])=><a key={label} href={href} target="_blank" rel="noopener noreferrer">{label} <span>↗</span></a>)}</nav>
      <a className="footer-email" href={'mailto:'+siteLinks.email}>Email me <span>↗</span></a>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Vinodh Kumar R</span><a href="#home">Back to top ↑</a></div>
  </div></footer>;
}
