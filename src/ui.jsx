import { useEffect, useRef } from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import c from './config';
export const Section = ({ id, title, children }) => (
  <section id={id} className="max-w-5xl mx-auto px-5 py-16"><h2 className="font-head text-3xl font-bold mb-8">{title}</h2>{children}</section>);
export const Socials = () => (<div className="flex gap-3">
  {[[c.github,Github,'GitHub'],[c.linkedin,Linkedin,'LinkedIn'],[c.email&&`mailto:${c.email}`,Mail,'Email']].map(([url,I,l]) =>
    url ? <a key={l} href={url} target="_blank" rel="noreferrer" aria-label={l} className="glass p-3"><I size={20}/></a>
        : <span key={l} title={`Add ${l} in config.js`} aria-label={`${l} not added yet`} className="glass p-3 opacity-40"><I size={20}/></span>)}
</div>);
export function Cursor() {
  const r = useRef();
  useEffect(() => { const m = e => { const s = e.target.closest('a,button') ? 1.7 : 1; r.current.style.transform = `translate(${e.clientX}px,${e.clientY}px) scale(${s})`; };
    window.addEventListener('pointermove', m); return () => window.removeEventListener('pointermove', m); }, []);
  return <div ref={r} className="cursor" aria-hidden="true"/>;
}
