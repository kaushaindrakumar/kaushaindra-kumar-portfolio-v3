'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Braces, Camera, ChevronLeft, ChevronRight, CircuitBoard, Layers3, Sparkles, X } from 'lucide-react';
import { LayoutGroup, MotionConfig, motion } from 'motion/react';
import { filters, metrics, projects, type Project } from '@/content/portfolio';
import { Stack } from './primitives';
import overview from '../public/assets/overview.png';
import mobile from '../public/assets/mobile-overview.png';
import task from '../public/assets/task-detail.png';

const screenshots = [
  { image: overview, label: 'Desktop dashboard', alt: 'NexusQueue dashboard showing task counts, trends and recent tasks' },
  { image: task, label: 'Task detail', alt: 'NexusQueue completed task showing execution details and attempt history' },
  { image: mobile, label: 'Mobile dashboard', alt: 'NexusQueue dashboard at a mobile viewport' },
];

const stages = [
  { label: 'API', icon: Braces, detail: 'The Spring Boot API authenticates requests, validates task input, audits changes and returns a status URL.' },
  { label: 'PostgreSQL', icon: Layers3, detail: 'The scheduler locks due tasks and commits their QUEUED transition and outbox events in one transaction.' },
  { label: 'Kafka', icon: CircuitBoard, detail: 'The relay publishes versioned execution events keyed by task ID. Publication can repeat after an ambiguous acknowledgement.' },
  { label: 'Worker', icon: Sparkles, detail: 'Workers atomically claim the expected attempt, run approved handlers in a bounded pool and persist the outcome. Expired leases trigger bounded retries.' },
];

export function Architecture() {
  const [active, setActive] = useState(0);
  return <div className="architecture">
    <div className="architecture-stages" aria-label="Task dispatch stages">{stages.map(({ label, icon: Icon }, index) => <button type="button" key={label} aria-pressed={active === index} onClick={() => setActive(index)}><Icon size={18}/><span>{label}</span></button>)}</div>
    <p aria-live="polite">{stages[active].detail}</p>
    <p className="fine">Redis stores short-lived auth rate counters. Prometheus scrapes Actuator metrics from the API and worker.</p>
  </div>;
}

export function Gallery() {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const slide = screenshots[index];
  const change = (offset: number) => setIndex(current => (current + offset + screenshots.length) % screenshots.length);
  function controls() {
    return <div className="gallery-controls"><button className="icon-button" aria-label="Previous screenshot" onClick={() => change(-1)}><ChevronLeft size={18}/></button><span aria-live="polite">{slide.label} · {index + 1}/{screenshots.length}</span><button className="icon-button" aria-label="Next screenshot" onClick={() => change(1)}><ChevronRight size={18}/></button></div>;
  }
  return <figure className="gallery">
    <button ref={opener} className="gallery-image" aria-label={'Enlarge ' + slide.label} onClick={() => dialog.current?.showModal()}><Image src={slide.image} alt={slide.alt} sizes="(max-width: 820px) 90vw, 620px"/><span><Camera size={15}/> Enlarge</span></button>
    <figcaption>{controls()}</figcaption>
    <dialog ref={dialog} className="gallery-dialog" aria-label="NexusQueue screenshot gallery" onClose={() => opener.current?.focus()} onKeyDown={event => { if (event.key === 'ArrowRight') change(1); if (event.key === 'ArrowLeft') change(-1); }}>
      <div className="dialog-heading"><h2>NexusQueue screenshots</h2><button className="icon-button" aria-label="Close screenshot gallery" onClick={() => dialog.current?.close()}><X size={18}/></button></div>
      <Image src={slide.image} alt={slide.alt} sizes="95vw"/>{controls()}
    </dialog>
  </figure>;
}

export function Metrics() {
  return <div className="benchmark"><p className="mono">Controlled local benchmark · 4 submitting clients / 1 worker</p><dl>{metrics.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></div>;
}

function Featured({ project }: { project: Project }) {
  const [preview, setPreview] = useState('Dashboard');
  return <article className="featured panel">
    <div className="featured-copy"><p className="status"><span className="dot"/>{project.status}</p><h3>{project.name}</h3><p>{project.description}</p><Stack items={project.stack.slice(0, 6)} />
      <a className="button primary" href="/projects/nexusqueue/">Explore Case Study <ArrowRight size={16}/></a>
    </div>
    <div className="preview"><div className="preview-bar" aria-label="Project preview">{['Dashboard', 'Architecture'].map(tab => <button key={tab} aria-pressed={preview === tab} onClick={() => setPreview(tab)}>{tab}</button>)}</div>{preview === 'Dashboard' ? <Gallery /> : <Architecture />}</div>
    <Metrics />
    <div className="actions featured-links">{project.links.slice(0, 4).map(link => <a className="textlink" href={link.href} key={link.href}>{link.label} <ArrowUpRight size={14}/></a>)}</div>
  </article>;
}

export function Showcase() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All Projects');
  const visible = projects.filter(project => filter === 'All Projects' || project.tags.includes(filter));
  const other = visible.filter(project => project.slug !== 'nexusqueue');
  const icons = { 'fintech-gateway': Braces, 'ecommerce-platform': CircuitBoard, 'datascout-ai': Sparkles };
  return <MotionConfig reducedMotion="user"><LayoutGroup>
    <div className="filters" aria-label="Filter projects">{filters.map(value => <button key={value} aria-pressed={filter === value} onClick={() => setFilter(value)}>{value}</button>)}</div>
    <p className="sr-only" role="status">{visible.length} projects shown</p>
    {visible.includes(projects[0]) && <Featured project={projects[0]}/>}
    <div className="project-grid">{other.map(project => {
      const Icon = icons[project.slug as keyof typeof icons];
      return <motion.article layout="position" transition={{ duration: 0.2 }} className="panel project-card" key={project.slug}>
        <div className="project-icon"><Icon size={23}/></div><p className="status">{project.status}</p><h3>{project.name}</h3><p>{project.description}</p><Stack items={project.stack.slice(0, 3)} /><a className="textlink" href={'/projects/' + project.slug + '/'}>Read case study <ArrowRight size={16}/></a>
      </motion.article>;
    })}</div>
  </LayoutGroup></MotionConfig>;
}
