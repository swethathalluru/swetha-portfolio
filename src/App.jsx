import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X, Download } from 'lucide-react';
import c from './config'; import { Section, Socials, Cursor } from './ui'; import Contact from './Contact';

const Resume = () => c.resume
  ? <a className="btn glass" href={c.resume} download><Download size={18}/>Download resume</a>
  : <button className="btn glass opacity-50" disabled title="Set resume in config.js"><Download size={18}/>Resume coming soon</button>;

export default function App() {
  const [light, setLight] = useState(() => { try { return localStorage.theme === 'light'; } catch { return false; } });
  const [open, setOpen] = useState(false);
  const [cat, setCat] = useState(Object.keys(c.skills)[0]);
  const [tag, setTag] = useState('All');
  useEffect(() => { document.documentElement.classList.toggle('light', light); try { localStorage.theme = light ? 'light' : 'dark'; } catch {} }, [light]);
  const nav = ['About','Skills','Experience','Projects','Education',
    c.certifications.length && 'Certifications', c.codingProfiles.length && 'Profiles','Resume','Contact'].filter(Boolean);
  const chips = (list, cur, set) => <div className="flex flex-wrap gap-2 mb-6">{list.map(x =>
    <button key={x} aria-pressed={x===cur} onClick={() => set(x)} className={`btn !py-2 ${x===cur?'grad':'glass'}`}>{x}</button>)}</div>;
  const shown = c.projects.filter(p => tag === 'All' || p.tag === tag);

  return (<>
    <Cursor/>
    <header className="sticky top-0 z-50 glass !rounded-none">
      <nav className="max-w-5xl mx-auto px-5 py-3 flex items-center justify-between gap-3">
        <a href="#home" className="font-head font-bold">{c.name}</a>
        <div className={`${open?'flex':'hidden'} lg:flex absolute lg:static top-full inset-x-0 flex-col lg:flex-row gap-4 p-5 lg:p-0 bg-[var(--bg)] lg:bg-transparent text-sm`}>
          {nav.map(n => <a key={n} href={'#'+n.toLowerCase()} onClick={() => setOpen(false)}>{n}</a>)}
        </div>
        <div className="flex gap-2 ml-auto lg:ml-0">
          <button onClick={() => setLight(!light)} aria-label="Toggle light or dark theme" className="p-2">{light?<Moon/>:<Sun/>}</button>
          <button onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} className="p-2 lg:hidden">{open?<X/>:<Menu/>}</button>
        </div>
      </nav>
    </header>
    <main>
      <section id="home" className="max-w-5xl mx-auto px-5 py-20 grid md:grid-cols-[1.5fr_1fr] gap-10 items-center">
        <motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.7}}>
          <h1 className="font-head text-5xl md:text-7xl font-bold leading-tight">{c.name}</h1>
          <p className="text-xl font-semibold mt-4 text-violet-400">{c.role}</p>
          <p className="mt-3 text-[var(--mut)] max-w-lg">{c.intro}</p>
          <div className="flex flex-wrap gap-3 my-7"><a href="#contact" className="btn grad">Contact me</a><Resume/></div>
          <Socials/>
        </motion.div>
        <motion.div animate={{y:[0,-10,0]}} transition={{duration:7,repeat:Infinity}} className="grad w-64 h-80 md:w-72 md:h-96 mx-auto rounded-[9rem] p-1.5">
          {c.photo ? <img src={c.photo} alt={c.name} className="w-full h-full object-cover rounded-[9rem]"/>
            : <div className="w-full h-full rounded-[9rem] bg-[var(--bg)] text-[var(--fg)] grid place-items-center font-head text-6xl">ST</div>}
        </motion.div>
      </section>

      <Section id="about" title="About me"><p className="glass p-6 leading-8 max-w-3xl">{c.about}</p></Section>

      <Section id="skills" title="Skills">{chips(Object.keys(c.skills), cat, setCat)}
        <motion.ul key={cat} initial={{opacity:0}} animate={{opacity:1}} className="flex flex-wrap gap-3">
          {c.skills[cat].map(s => <li key={s} className="glass px-5 py-3">{s}</li>)}</motion.ul></Section>

      <Section id="experience" title="Internship experience">
        <div className="grid gap-4">{c.internships.map(j => <div key={j.company} className="glass p-6 border-l-4 !border-l-violet-500"><h3 className="font-head text-xl">{j.role}</h3>
          <p className="text-[var(--mut)]">{j.company} ({j.info})</p>
          <ul className="list-disc pl-5 mt-3">{j.highlights.map(h => <li key={h}>{h}</li>)}</ul></div>)}</div></Section>

      <Section id="projects" title="Featured projects">{chips(['All',...new Set(c.projects.map(p=>p.tag))], tag, setTag)}
        <motion.div layout className="grid md:grid-cols-2 gap-6"><AnimatePresence>
          {shown.map(p => <motion.article layout key={p.title} initial={{opacity:0,scale:.96}} animate={{opacity:1,scale:1}} exit={{opacity:0}} whileHover={{y:-4}} className="glass overflow-hidden">
            {p.image ? <img src={p.image} alt={p.title+' screenshot'} loading="lazy" className="h-44 w-full object-cover"/>
              : <div aria-hidden="true" className="grad h-44 grid place-items-center font-head text-3xl">{p.title.split(' ').slice(0,4).map(w=>w[0]).join('')}</div>}
            <div className="p-5"><h3 className="font-head text-lg">{p.title}</h3><p className="text-[var(--mut)] mt-2">{p.text}</p>
              <p className="text-sm mt-3">{p.stack.join(', ')}</p>
              <div className="flex gap-4 mt-3 font-semibold underline">{p.github&&<a href={p.github} target="_blank" rel="noreferrer">GitHub code</a>}{p.demo&&<a href={p.demo} target="_blank" rel="noreferrer">Live demo</a>}</div>
            </div></motion.article>)}
        </AnimatePresence></motion.div></Section>

      <Section id="education" title={c.achievements.length ? 'Education and achievements' : 'Education'}>
        {c.education.map(e => <div key={e.title} className="glass p-6 mb-4"><h3 className="font-head">{e.title}</h3><p className="text-[var(--mut)]">{e.place}. {e.note}</p></div>)}
        <ul className="list-disc pl-5 mt-4">{c.achievements.map(a => <li key={a}>{a}</li>)}</ul></Section>

      {[['certifications','Certifications',c.certifications],['profiles','Coding profiles',c.codingProfiles]].map(([id,t,list]) => list.length > 0 &&
        <Section key={id} id={id} title={t}><div className="flex flex-wrap gap-3">{list.map(x =>
          <a key={x.name} href={x.url || undefined} target="_blank" rel="noreferrer" className="glass p-5">{x.name}{x.issuer && `, ${x.issuer}`}</a>)}</div></Section>)}

      <Section id="resume" title="Resume"><Resume/></Section>
      <Section id="contact" title="Contact me"><Contact/></Section>
    </main>
    <footer className="border-t border-[var(--line)] p-8 flex flex-col items-center gap-4"><Socials/><p>© {new Date().getFullYear()} {c.name}</p></footer>
  </>);
}
