import { useEffect, useRef } from 'react';
export default function MediaDialog({ item, onClose }) {
  const ref=useRef(null);
  useEffect(()=>{if(item)ref.current.showModal();else ref.current.close();},[item]);
  return <dialog ref={ref} className="media-dialog" onCancel={onClose} onClose={onClose} onClick={e=>{if(e.target===ref.current)onClose();}} aria-label={item?.title || 'Media preview'}>{item&&<div><button type="button" autoFocus onClick={onClose} aria-label="Close preview">Close ×</button><img src={item.image} alt={item.title}/><p>{item.title}</p></div>}</dialog>;
}
