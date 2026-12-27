import { useState } from 'react'; import c from './config';
export default function Contact() {
  const [err, setErr] = useState({}); const [status, setStatus] = useState('');
  async function send(e) {
    e.preventDefault(); const form = e.target; const d = Object.fromEntries(new FormData(form)); const x = {};
    if (d.name.trim().length < 2) x.name = 'Enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(d.email)) x.email = 'Enter a valid email address.';
    if (d.message.trim().length < 10) x.message = 'Write at least 10 characters.';
    setErr(x); setStatus(''); if (Object.keys(x).length) return;
    if (c.formEndpoint) {
      try { const r = await fetch(c.formEndpoint, { method:'POST', body:new FormData(form), headers:{Accept:'application/json'} });
        if (!r.ok) throw 0; form.reset(); setStatus('Message sent.'); }
      catch { setStatus('Message not sent. Please try again or email me.'); }
    } else if (c.email) {
      location.href = `mailto:${c.email}?subject=${encodeURIComponent('Portfolio message from '+d.name)}&body=${encodeURIComponent(d.message+'\n\n'+d.email)}`;
      setStatus('Opening your email app. Press send there.');
    } else setStatus('Contact email is not set up yet.');
  }
  return (<form onSubmit={send} noValidate className="glass p-6 grid gap-4 max-w-xl">
    {['name','email','message'].map(k => { const Tag = k === 'message' ? 'textarea' : 'input'; return (
      <label key={k} className="grid gap-1 capitalize font-semibold">{k}
        <Tag name={k} type={k==='email'?'email':'text'} rows={4} aria-invalid={!!err[k]} className="rounded-xl bg-transparent border border-[var(--line)] p-3 font-normal normal-case"/>
        {err[k] && <span role="alert" className="text-sm text-rose-400 normal-case">{err[k]}</span>}
      </label>); })}
    <button className="btn grad justify-self-start">Send message</button><p role="status">{status}</p>
  </form>);
}
