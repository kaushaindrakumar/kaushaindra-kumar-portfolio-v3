import { Education, Experience, Resume, Skills } from '@/components/primitives';
import { pageMetadata } from '@/components/metadata';

export const metadata = pageMetadata('About', 'Engineering background, work experience, and technical skills.', '/about/');

export default function About() {
  return <>
    <header className="page-hero"><p className="kicker">Engineering background</p><h1>About me</h1><p>I am a software engineer working across Java services, web interfaces and applied AI workflows.</p><div className="actions"><Resume /><a href="/recruiter/" className="button">Recruiter overview</a></div></header>
    <div className="page-body">
      <section className="panel"><h2>How I approach software</h2><p>I start by clarifying the service contract and where state lives. On distributed systems such as NexusQueue, that means writing down delivery guarantees, which attempt owns an execution and how the system recovers when work is interrupted.</p><p>At the interface, I focus on feedback that helps people understand what happened and what they can do next. My interests span backend reliability, maintainable frontend systems and applied AI for learning and assessment.</p><p><a className="textlink" href="/projects/nexusqueue/">Explore these decisions in NexusQueue</a></p></section>
      <section id="experience"><h2>Experience</h2><Experience /></section>
      <section id="skills"><h2>Skills</h2><Skills /></section>
      <section id="education"><h2>Education</h2><Education /></section>
    </div>
  </>;
}
