'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { projects, roles } from '@/content/portfolio';

const focus = {
  Backend: 'Java, Spring Boot, REST APIs, Kafka and PostgreSQL',
  'Full Stack': 'Spring Boot, React, TypeScript and PostgreSQL',
  Frontend: 'React, Next.js, TypeScript and accessible interfaces',
  'Applied AI': 'LLM integration, structured learning modules and assessment workflows',
};
export function RoleEvidence() {
  const [role, setRole] = useState<(typeof roles)[number]>('Backend');
  return <>
    <div className="filters" aria-label="Explore by role">{roles.map(item => <button key={item} aria-pressed={item === role} onClick={() => setRole(item)}>{item}</button>)}</div>
    <p aria-live="polite">{focus[role]}</p>
    <ul>{projects.filter(project => project.roles.includes(role)).map(project => <li key={project.slug}><a href={'/projects/' + project.slug + '/'}>{project.name}</a> · {project.status}</li>)}</ul>
    <div className="actions">{projects[0].links.slice(0, 3).map(link => <a key={link.href} className="textlink" href={link.href}>{link.label} <ArrowUpRight size={14}/></a>)}</div>
  </>;
}
