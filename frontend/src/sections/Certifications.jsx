import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { SiAmazonwebservices, SiGooglecloud, SiOracle, SiPaloaltonetworks, SiSnyk, SiHackerrank } from 'react-icons/si';
import useMotionPreference from '../components/useMotionPreference';
import MediaDialog from '../components/MediaDialog';
import { certifications } from '../data/evidence';

const filters = [
  { label: 'All', match: () => true },
  ...['AWS', 'Google Cloud', 'Microsoft', 'Oracle'].map(issuer => ({ label: issuer, match: item => item.issuer === issuer })),
  { label: 'Security', match: item => ['Palo Alto Networks', 'Snyk'].includes(item.issuer) },
  { label: 'Design & programming', match: item => ['IBM', 'HackerRank'].includes(item.issuer) },
];

const issuers = [
  { name: 'AWS', filter: 'AWS', icon: SiAmazonwebservices, mark: 'aws' },
  { name: 'Google Cloud', filter: 'Google Cloud', icon: SiGooglecloud, mark: 'google' },
  { name: 'Microsoft', filter: 'Microsoft', mark: 'microsoft' },
  { name: 'Oracle', filter: 'Oracle', icon: SiOracle, mark: 'oracle' },
  { name: 'Palo Alto Networks', filter: 'Security', icon: SiPaloaltonetworks, mark: 'paloalto' },
  { name: 'Snyk', filter: 'Security', icon: SiSnyk, mark: 'snyk' },
  { name: 'IBM', filter: 'Design & programming', mark: 'ibm' },
  { name: 'HackerRank', filter: 'Design & programming', icon: SiHackerrank, mark: 'hackerrank' },
];

function IssuerMark({ issuer }) {
  const Icon = issuer.icon;
  return <span className={`credential-issuer-mark credential-issuer-${issuer.mark}`}>
    {Icon ? <Icon aria-hidden="true"/> : issuer.mark === 'microsoft' ? <span className="credential-microsoft-symbol" aria-hidden="true"><i/><i/><i/><i/></span> : null}
    <strong>{issuer.name}</strong>
  </span>;
}

export default function Certifications() {
  const reduced = useMotionPreference();
  const [filter, setFilter] = useState('All');
  const [preview, setPreview] = useState(null);
  const [paused, setPaused] = useState(false);
  const shown = certifications.filter(filters.find(item => item.label === filter).match);

  return <div className="credential-library">
    <div className="credential-library-top"><p>Certifications in cloud, AI and security, plus design and programming badges.</p><span><strong>{certifications.length}</strong> credentials & badges</span></div>
    <div className="credential-issuer-section">
      <div className="credential-issuer-heading"><span>CREDENTIAL ISSUERS</span><div><a href="https://www.credly.com/users/vinodhkumar-ravikrishnan/badges/credly" target="_blank" rel="noopener noreferrer">View on Credly ↗</a>{!reduced && <button type="button" onClick={() => setPaused(value => !value)} aria-pressed={paused}>{paused ? 'Play issuer strip' : 'Pause issuer strip'}</button>}</div></div>
      <div className={`credential-issuer-viewport${paused ? ' is-paused' : ''}${reduced ? ' is-static' : ''}`}>
        <div className="credential-issuer-track">
          <div className="credential-issuer-set">{issuers.map(issuer => <span className="credential-issuer-clone" key={issuer.name}><IssuerMark issuer={issuer}/></span>)}</div>
          {!reduced && <div className="credential-issuer-set" aria-hidden="true">{issuers.map(issuer => <span className="credential-issuer-clone" key={issuer.name}><IssuerMark issuer={issuer}/></span>)}</div>}
        </div>
      </div>
    </div>
    <div className="credential-filters" role="group" aria-label="Filter credentials">{filters.map(item => <button type="button" key={item.label} aria-pressed={filter === item.label} onClick={() => setFilter(item.label)}>{item.label}{filter === item.label && <motion.i layoutId="credential-filter-marker" transition={{ duration: reduced ? 0 : .25 }} aria-hidden="true"/>}</button>)}</div>
    <div className="credential-library-index"><span>{filter === 'All' ? 'THE COMPLETE INDEX' : filter.toUpperCase()}</span><span aria-live="polite">{shown.length} {shown.length === 1 ? 'item' : 'items'}</span></div>
    <div className="credential-catalog"><AnimatePresence initial={false} mode="popLayout">{shown.map(item => {
      const Card = item.image ? motion.button : motion.article;
      return <Card layout={!reduced} key={item.title} className="credential-record" type={item.image ? 'button' : undefined} aria-label={item.image ? `View ${item.title}` : item.title} onClick={item.image ? () => setPreview(item) : undefined} initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reduced ? undefined : { opacity: 0, scale: .97 }} whileHover={item.image && !reduced ? { y: -5 } : undefined} transition={{ duration: reduced ? 0 : .28 }}>
        <div className="credential-record-meta"><span>{item.issuer}</span><span>{String(certifications.indexOf(item) + 1).padStart(2, '0')}</span></div>
        <div className="credential-record-content">{item.image ? <img src={item.image} alt="" loading="lazy"/> : <span className={`credential-issuer-letter${item.monogram?.length > 1 ? ' is-wordmark' : ''}`} aria-hidden="true">{item.monogram || item.issuer[0]}</span>}<div><small>{item.category}</small><strong>{item.short}</strong></div></div>
        <div className="credential-record-foot"><span>{item.image ? 'View credential' : item.foot}</span>{item.image && <b aria-hidden="true">↗</b>}</div>
      </Card>;
    })}</AnimatePresence></div>
    <MediaDialog item={preview} onClose={() => setPreview(null)}/>
  </div>;
}
