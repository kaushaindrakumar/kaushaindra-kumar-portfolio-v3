import { PrintButton } from '@/components/contact';
import { pageMetadata } from '@/components/metadata';
import { Credentials, Education, Experience, Resume, Socials } from '@/components/primitives';
import { RoleEvidence } from '@/components/recruiter';
import { profile, resume } from '@/content/portfolio';

export const metadata = pageMetadata('Recruiter Overview', 'Experience, role-specific skills, engineering evidence and resume.', '/recruiter/');

export default function Recruiter() {
  return <>
    <header className="page-hero"><p className="kicker">Recruiter overview</p><h1>{profile.name}</h1><p>{profile.title} · Java Backend · Full Stack · Applied AI</p><p>{profile.description}</p><div className="actions"><Resume primary />{resume && <a className="button" href={resume}>Preview Resume</a>}<PrintButton /></div></header>
    <div className="page-body">
      <section className="panel"><h2>Skills and project evidence</h2><RoleEvidence /></section>
      <section><h2>Experience</h2><Experience /></section>
      <section><h2>Education</h2><Education /></section>
      <section><h2>Certifications</h2><Credentials /></section>
      <section><h2>Contact</h2><a href={'mailto:' + profile.email}>{profile.email}</a><Socials full /></section>
    </div>
  </>;
}
