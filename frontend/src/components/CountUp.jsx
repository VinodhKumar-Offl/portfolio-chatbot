import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';
import useMotionPreference from './useMotionPreference';

export default function CountUp({ value, suffix = '', className }) {
  const ref = useRef(null);
  const entered = useInView(ref, { once: true, amount: .6 });
  const reduced = useMotionPreference();
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!entered || reduced) return;
    const animation = animate(0, value, { duration: 1.5, ease: [.2, .8, .2, 1], onUpdate: number => setCount(Math.round(number)) });
    return () => animation.stop();
  }, [entered, reduced, value]);
  return <span ref={ref} className={className}><span className="sr-only">{value.toLocaleString('en-US')}{suffix}</span><span aria-hidden="true">{(reduced ? value : count).toLocaleString('en-US')}{suffix}</span></span>;
}
