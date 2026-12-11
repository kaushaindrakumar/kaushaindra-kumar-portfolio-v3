import Image from 'next/image';
import { ArrowRight, Braces, CircuitBoard, Code2, FlaskConical, Layers3, ShieldCheck, Sparkles } from 'lucide-react';
import portrait from '../public/assets/portrait.webp';
import { Credentials, Education, Experience, Resume, Skills, Socials, Stack } from '@/components/primitives';
import { Showcase } from '@/components/showcase';
import { currentEmployment, profile, siteUrl } from '@/content/portfolio';

export const metadata = { ...(siteUrl && { alternates: { canonical: '/' } }) };
const highlights = [
  ['Distributed systems', 'nexusqueue', CircuitBoard],
  ['Backend architecture', 'fintech-gateway', Braces],
  ['Full stack development', 'ecommerce-platform', Layers3],
  ['Applied AI', 'datascout-ai', Sparkles],
  ['Automated testing', 'nexusqueue/#testing', FlaskConical],
  ['Security & performance', 'nexusqueue/#security', ShieldCheck],
] as const;

export default function Home() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: siteUrl,
    mainEntity: {
      '@type': 'Person',
      name: profile.name,
      jobTitle: currentEmployment.title,
      worksFor: { '@type': 'Organization', name: currentEmployment.company },
      sameAs: [profile.github, profile.linkedin],
    },
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }} />
    <section className="hero" id="home">
      <div className="hero-copy">
        <p className="kicker"><Code2 size={16} /> Software Engineer</p>
        <h1>Kaushaindra<br />Kumar<span>.</span></h1>
        <p className="hero-focus">Java Backend <i/> Full Stack Development <i/> Applied AI</p>
        <p className="hero-intro">{profile.description}</p>
        <div className="actions"><a className="button primary" href="#projects">View Engineering Projects <ArrowRight size={17} /></a><Resume /></div>
        <Socials /><Stack items={['Java 21', 'Spring Boot', 'React', 'TypeScript']} />
      </div>
      <figure className="portrait"><Image src={portrait} alt="Kaushaindra Kumar wearing a mustard jacket" preload sizes="(max-width: 720px) 90vw, 380px" /><figcaption><span className="dot" /> Delhi NCR, India</figcaption></figure>
    </section>
    <section className="highlights" aria-label="Engineering highlights">{highlights.map(([label, slug, Icon]) => <a key={label} href={'/projects/' + (slug.includes('#') ? slug : slug + '/')}><Icon size={19} /><span>{label}</span><ArrowRight size={14} className="highlight-arrow" /></a>)}</section>
    <section id="projects" className="section"><p className="kicker">Engineering portfolio</p><h2>Selected projects</h2><Showcase /></section>
    <div className="profile-grid">
      <section id="about" className="panel profile-summary"><p className="kicker">Profile</p><h2>About me</h2><p>I work across Java backend services, database-driven applications, React interfaces and AI workflows. I focus on clear API contracts, reliable execution and practical interfaces.</p><Stack items={['Java', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL']} /><a className="textlink" href="/about/">Read about my engineering approach <ArrowRight size={16} /></a></section>
      <section id="experience" className="panel profile-summary"><h2>Experience</h2><Experience /></section>
    </div>
    <section id="skills" className="section"><h2>Technical skills</h2><Skills /></section>
    <div className="profile-grid credentials"><section id="education"><h2>Education</h2><Education /></section><section id="certifications"><h2>Certifications</h2><Credentials /></section></div>
    <section id="contact" className="section"><h2>Let’s talk</h2><p>For engineering roles and technical conversations.</p><div className="actions"><a className="button primary" href="/contact/">Contact me <ArrowRight size={16}/></a><a className="button" href="/recruiter/">Recruiter overview</a></div></section>
  </>;
}
