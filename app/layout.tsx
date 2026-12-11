import type { Metadata } from 'next';
import { ArrowUp, Terminal } from 'lucide-react';
import { Header, Assistant } from '@/components/shell';
import { profile, siteUrl } from '@/content/portfolio';
import './globals.css';

export const metadata: Metadata = {
  title: { default: profile.name + ' | Software Engineer', template: '%s | ' + profile.name },
  description: profile.description,
  ...(siteUrl && { metadataBase: new URL(siteUrl) }),
  openGraph: { title: profile.name + ' | Software Engineer', description: profile.description, type: 'website', ...(siteUrl && { url: new URL('/', siteUrl), images: ['/assets/portrait.jpg'] }) },
};
const theme = "try{document.documentElement.dataset.theme=localStorage.getItem('portfolio-theme')||'dark'}catch{}";

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: theme }} /></head><body>
    <a className="skip" href="#main">Skip to content</a>
    <Header />
    <main id="main" className="wrap" tabIndex={-1}>{children}</main>
    <footer className="wrap"><span><Terminal size={16}/> {profile.name}</span><div className="actions"><a href="/recruiter/">Recruiter overview</a><a href="#main">Back to top <ArrowUp size={14} /></a></div></footer>
    <Assistant />
  </body></html>;
}
