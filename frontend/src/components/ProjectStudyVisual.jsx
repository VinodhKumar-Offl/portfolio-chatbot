const metadata = {
  waste: ['01 / IMAGE CLASSIFICATION', 'FLASK · TENSORFLOW'],
  drowsiness: ['02 / VIDEO ANALYSIS', 'PYTHON · OPENCV'],
  face: ['03 / RECOGNITION', 'PYTHON · DLIB'],
};

export default function ProjectStudyVisual({ kind }) {
  const [label, stack] = metadata[kind];
  return <div className={`project-study study-${kind}`} role="img" aria-label={kind === 'waste' ? 'Waste image classification process' : kind === 'drowsiness' ? 'Driver alertness signal process' : 'Face recognition process'}>
    <div className="project-study-top"><span>{label}</span><span>{stack}</span></div>
    {kind === 'waste' && <div className="project-study-main waste-main">
      <div className="waste-sample"><div className="waste-sample-grid">{['P','M','G','O','E','C'].map(letter => <span key={letter}>{letter}</span>)}</div><small>IMAGE INPUT</small></div>
      <span className="study-flow-arrow" aria-hidden="true">→</span>
      <div className="waste-result"><span>CLASSIFICATION</span><strong>Category</strong><i/><i/><i/><small>PAPER · METAL · GLASS · OTHER</small></div>
    </div>}
    {kind === 'drowsiness' && <div className="project-study-main drowsiness-main">
      <div className="eye-monitor"><span>FACIAL LANDMARKS</span><svg viewBox="0 0 240 110" aria-hidden="true"><path d="M24 55C78-3 162-3 216 55C162 113 78 113 24 55Z"/><circle cx="120" cy="55" r="27"/><circle cx="120" cy="55" r="8" className="eye-pupil"/>{[[24,55],[58,28],[95,10],[145,10],[182,28],[216,55],[182,82],[145,100],[95,100],[58,82]].map(([x,y])=><circle key={`${x}-${y}`} cx={x} cy={y} r="3" className="landmark"/>)}</svg><small>VIDEO FRAME / EYE REGION</small></div>
      <div className="alertness-trace"><span>ALERTNESS SIGNAL</span><svg viewBox="0 0 160 72" preserveAspectRatio="none" aria-hidden="true"><path d="M0 49H160" className="trace-base"/><path d="M0 28 L16 24 L30 31 L44 18 L59 26 L73 25 L88 39 L103 44 L119 46 L135 49 L160 50" className="trace-line"/></svg><small>LANDMARKS → THRESHOLD</small></div>
    </div>}
    {kind === 'face' && <div className="project-study-main face-main">
      <div className="face-frame"><span>LANDMARK DETECTION</span><svg viewBox="0 0 150 140" aria-hidden="true"><path d="M40 44C40 14 110 14 110 44L107 91C99 115 89 126 75 126C61 126 51 115 43 91Z"/><path d="M52 57L67 54M83 54L98 57M60 83L90 83M65 101L85 101"/>{[[40,44],[52,57],[67,54],[83,54],[98,57],[110,44],[43,91],[60,83],[75,83],[90,83],[107,91],[65,101],[85,101],[75,126]].map(([x,y])=><circle key={`${x}-${y}`} cx={x} cy={y} r="2.4" className="landmark"/>)}</svg></div>
      <div className="face-stages"><span>PIPELINE</span><strong>01 / Detect</strong><strong>02 / Extract</strong><strong>03 / Match</strong></div>
    </div>}
    <div className="project-study-bottom"><span>PERSONAL PROJECT</span><span>VIEW SOURCE ↗</span></div>
  </div>;
}
