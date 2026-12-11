import { ContactForm, CopyEmail } from '@/components/contact';
import { pageMetadata } from '@/components/metadata';
import { Socials } from '@/components/primitives';
import { profile } from '@/content/portfolio';

export const metadata = pageMetadata('Contact', 'Contact Kaushaindra Kumar about engineering roles and collaborations.', '/contact/');

export default function Contact() {
  return <>
    <header className="page-hero"><h1>Get in touch</h1><p>For software engineering opportunities, collaborations and technical questions.</p></header>
    <div className="page-body contact-grid">
      <section className="panel contact-links"><h2>Direct contact</h2><a href={'mailto:' + profile.email}>{profile.email}</a><div className="actions"><CopyEmail /></div><Socials full /></section>
      <ContactForm />
    </div>
  </>;
}
