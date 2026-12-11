import { ArrowDownToLine, ArrowUpRight } from 'lucide-react';
import { credentials, education, experience, profile, resume, skills } from '@/content/portfolio';

export function Resume({ primary = false }: { primary?: boolean }) {
  if (!resume) return null;
  return <a className={primary ? 'button primary' : 'button'} href={resume} download><ArrowDownToLine size={16} /> Download Resume</a>;
}

export function Stack({ items }: { items: string[] }) {
  return <ul className="stack" aria-label="Technologies">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

export function Experience() {
  return <div className="timeline">{experience.map(item => <article key={item.company + item.date}><p className="mono date">{item.date}</p><div><h3>{item.title}</h3><p className="company">{item.company}</p><p>{item.detail}</p></div></article>)}</div>;
}

export function Skills() {
  return <div className="skillgrid">{skills.map(([title, detail, slug]) => <article className="panel" key={title}><h3>{title}</h3><p>{detail}</p><a className="textlink" href={'/projects/' + slug + '/'}>Project evidence <ArrowUpRight size={14} /></a></article>)}</div>;
}

export function Education() {
  return <div className="panel education-list">{education.map(entry => <article key={entry.degree}>
    <h3>{entry.degree}</h3>
    <p>{entry.specialization}<br />{entry.institution} · {entry.years}</p>
  </article>)}</div>;
}

export function Credentials() {
  return credentials.length ? <div className="credential-grid">{credentials.map(item => <article className="panel credential-card" key={item.href}>
    <p className="mono">{item.issuer}</p>
    <h3>{item.title}</h3>
    <p>{item.type} · {item.date}</p>
    <a className="button small" href={item.href}>View Credential <ArrowUpRight size={14}/></a>
  </article>)}</div> : <p>Credential verification pending.</p>;
}

export function Socials({ full = false }: { full?: boolean }) {
  const links = [['GitHub', profile.github], ['LinkedIn', profile.linkedin], ...(full ? [['WhatsApp', profile.whatsapp]] : [])];
  return <div className="actions">{links.map(([name, href]) => <a className="textlink" href={href} key={name}>{name} <ArrowUpRight size={15}/></a>)}</div>;
}
