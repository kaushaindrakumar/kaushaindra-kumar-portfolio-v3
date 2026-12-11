'use client';

import { useEffect, useRef, useState } from 'react';
import { Command, Menu, MessageCircle, Moon, Sun, X } from 'lucide-react';
import { credentials, education, experience, nav, profile, projects, resume, skills } from '@/content/portfolio';

const destinations = [...nav, ['About page', '/about/'], ['Recruiter overview', '/recruiter/'], ...(resume ? [['Download resume', resume]] : []), ...projects.map(project => [project.name, '/projects/' + project.slug + '/'])];

export function Header() {
  const [theme, setTheme] = useState('dark');
  const [active, setActive] = useState('');
  const [menu, setMenu] = useState(false);
  const [query, setQuery] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);
  const first = useRef<HTMLInputElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);

  function openPalette() {
    if (dialog.current?.open || document.querySelector('dialog[open]')) return;
    previousFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : trigger.current;
    setQuery('');
    dialog.current?.showModal();
    first.current?.focus();
  }

  useEffect(() => {
    const themeFrame = requestAnimationFrame(() => setTheme(document.documentElement.dataset.theme || 'dark'));
    function shortcut(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (dialog.current?.open) dialog.current.close(); else openPalette();
      }
      if (event.key === 'Escape') setMenu(false);
    }
    function trackSection() {
      const sections = Array.from(document.querySelectorAll<HTMLElement>('main section[id]'));
      const current = sections.filter(section => section.getBoundingClientRect().top <= 155).at(-1);
      setActive(current?.id || (sections.length ? 'home' : location.pathname));
    }
    trackSection();
    window.addEventListener('scroll', trackSection, { passive: true });
    window.addEventListener('keydown', shortcut);
    return () => { cancelAnimationFrame(themeFrame); window.removeEventListener('scroll', trackSection); window.removeEventListener('keydown', shortcut); };
  }, []);

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('portfolio-theme', next); } catch {}
  }

  const matches = destinations.filter(([label]) => label.toLowerCase().includes(query.trim().toLowerCase()));
  return <header className="site-header"><div className="wrap header-row">
    <a href="/" className="brand" aria-label="KK. Kaushaindra Kumar home">KK<span>.</span></a>
    <nav id="site-nav" aria-label="Main navigation" data-open={menu}>
      {nav.map(([label, href]) => <a key={label} href={href} aria-current={active === href.replace('/#', '') ? href.includes('#') ? 'location' : 'page' : undefined} onClick={() => setMenu(false)}>{label}</a>)}
      {resume && <a href={resume} download className="mobile-resume" onClick={() => setMenu(false)}>Download resume</a>}
    </nav>
    <div className="header-actions">
      <button className="icon-button command-button" ref={trigger} onClick={openPalette} aria-label="Open command palette (Ctrl or Command K)" aria-haspopup="dialog"><Command size={15}/><kbd>K</kbd></button>
      <button className="icon-button" aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'} onClick={toggleTheme}>{theme === 'dark' ? <Sun size={17}/> : <Moon size={17}/>}</button>
      {resume && <a className="button small header-resume" href={resume} download>Resume</a>}
      <button className="icon-button menu-toggle" aria-controls="site-nav" aria-expanded={menu} aria-label={menu ? 'Close navigation' : 'Open navigation'} onClick={() => setMenu(!menu)}>{menu ? <X size={19}/> : <Menu size={19}/>}</button>
    </div>
    <dialog ref={dialog} aria-labelledby="palette-title" onClose={() => previousFocus.current?.focus()}>
      <div className="dialog-heading"><h2 id="palette-title">Quick navigation</h2><button className="icon-button" aria-label="Close command palette" onClick={() => dialog.current?.close()}><X size={18}/></button></div>
      <label>Search destinations<input ref={first} type="search" value={query} onChange={event => setQuery(event.target.value)} onKeyDown={event => {
        if (event.key === 'ArrowDown') dialog.current?.querySelector<HTMLAnchorElement>('.command-results a')?.focus();
        if (event.key === 'Enter' && matches.length === 1) dialog.current?.querySelector<HTMLAnchorElement>('.command-results a')?.click();
      }}/></label>
      <div className="command-results">{matches.map(([label, href]) => <a href={href} download={href === resume || undefined} key={label} onClick={() => dialog.current?.close()}>{label}</a>)}{!matches.length && <p>No matching destinations.</p>}</div>
      <p className="fine">Ctrl / ⌘ + K to toggle · Tab to navigate · Esc to close</p>
    </dialog>
  </div></header>;
}

const prompts = ['How does NexusQueue work?', 'What is your work experience?', 'What are your AI projects?', 'How can I contact you?'];

function answer(question: string) {
  const text = question.toLowerCase();
  const project = projects.find(item => text.includes(item.slug.split('-')[0])) || (/outbox|lease|retry|benchmark|kafka|testing/.test(text) ? projects[0] : /\bai\b|llm/.test(text) ? projects[3] : undefined);
  if (project) return { content: (text.includes('benchmark') ? project.chapters.Performance : project.chapters.Architecture) || project.description, href: '/projects/' + project.slug + '/', label: project.name };
  if (/job|experience|work history|employ|career/.test(text)) return { content: experience.map(item => item.title + ' at ' + item.company + ' (' + item.date + ')').join('. ') + '.', href: '/#experience', label: 'Experience' };
  if (/skill|language|stack/.test(text)) return { content: skills.slice(0, 5).map(([title, detail]) => title + ' — ' + detail).join('. ') + '.', href: '/#skills', label: 'Skills' };
  if (/certifi|credential/.test(text)) return { content: credentials.map(item => item.title + ' — ' + item.issuer).join('. ') || 'Credential verification is pending.', href: '/#certifications', label: 'Certifications' };
  if (/education|degree|university|[bm]\.?tech/.test(text)) return { content: education.map(entry => entry.degree + ' in ' + entry.specialization + ' at ' + entry.institution + ', ' + entry.years).join('. ') + '.', href: '/#education', label: 'Education' };
  if (/git|repository|source/.test(text)) return { content: 'The NexusQueue repository contains public source and documentation.', href: projects[0].links[0].href, label: 'NexusQueue source' };
  if (/email|contact|linkedin|whatsapp/.test(text)) return { content: 'You can reach Kaushaindra at ' + profile.email + '.', href: '/contact/', label: 'Contact options' };
  if (/project|work/.test(text)) return { content: projects.map(item => item.name).join(', ') + '.', href: '/#projects', label: 'Engineering projects' };
  return { content: 'Try asking about NexusQueue, experience, technical skills, education or contact details.', href: '/recruiter/', label: 'Recruiter overview' };
}

export function Assistant() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<{ question: string; reply: ReturnType<typeof answer> }[]>([]);
  useEffect(() => { if (log.current) log.current.scrollTop = log.current.scrollHeight; }, [messages]);
  function submit(question: string) {
    const clean = question.trim();
    if (!clean) return;
    setMessages(previous => [...previous.slice(-19), { question: clean, reply: answer(clean) }]);
    setQuery('');
  }
  return <>
    <button ref={trigger} className="assistant-trigger" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}><MessageCircle size={18}/> Ask Kaushaindra</button>
    <dialog ref={dialog} className="assistant-dialog" aria-labelledby="assistant-title" onClose={() => trigger.current?.focus()}>
      <div className="dialog-heading"><h2 id="assistant-title">Ask Kaushaindra</h2><button className="icon-button" aria-label="Close assistant" onClick={() => dialog.current?.close()}><X size={18}/></button></div>
      <p className="fine">Local portfolio knowledge lookup</p>
      <div className="actions suggestions">{prompts.map(prompt => <button key={prompt} className="button small" onClick={() => submit(prompt)}>{prompt}</button>)}</div>
      <div className="chat-log" ref={log} role="log" aria-label="Conversation">{messages.map(({ question, reply }, index) => <article key={index}><p><strong>You</strong> {question}</p><p>{reply.content}</p><a className="textlink" href={reply.href} onClick={() => dialog.current?.close()}>{reply.label}</a></article>)}</div>
      <form onSubmit={event => { event.preventDefault(); submit(query); }}><label>Your question<input value={query} onChange={event => setQuery(event.target.value)} maxLength={300} required/></label><button className="button primary">Ask</button></form>
    </dialog>
  </>;
}
