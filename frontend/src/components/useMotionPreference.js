import { useSyncExternalStore } from 'react';

const query='(prefers-reduced-motion: reduce)';
const subscribe=callback=>{const media=window.matchMedia(query);media.addEventListener('change',callback);return()=>media.removeEventListener('change',callback);};
const read=()=>window.matchMedia(query).matches;
export default function useMotionPreference(){return useSyncExternalStore(subscribe,read,()=>false);}
