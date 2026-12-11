import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Architecture, Gallery, Metrics } from '@/components/showcase';
import { Stack } from '@/components/primitives';
import { pageMetadata } from '@/components/metadata';
import { chapterNames, projects } from '@/content/portfolio';

type Props = { params: Promise<{ slug: string }> };
const anchor = (heading: string) => heading.toLowerCase().replaceAll(' ', '-');

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();
  return pageMetadata(project.name, project.description, '/projects/' + slug + '/');
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();
  const featured = project.slug === 'nexusqueue';
  const defaults = {
    Overview: project.description,
    'Technology selection': 'Technologies identified in the supplied project description.',
    Testing: 'Public test results and CI evidence are unavailable.',
    Security: 'Public security review evidence is unavailable.',
    Performance: 'Public benchmark measurements are unavailable.',
    Limitations: 'Implementation details and operational results are limited to the information available for this case study.',
  } as const;
  return <>
    <header className="page-hero"><a className="textlink" href="/#projects"><ArrowLeft size={15}/> Projects</a><p className="kicker">{project.status}</p><h1>{project.name}</h1><p>{project.description}</p></header>
    <div className="case-grid page-body">
      <aside className="toc panel"><details open><summary>On this page</summary><ol>{chapterNames.map(title => <li key={title}><a href={'#' + anchor(title)}>{title}</a></li>)}</ol></details></aside>
      <div className="case-content">
        {chapterNames.map(title => <section id={anchor(title)} key={title}><h2>{title}</h2>
          {title === 'Verification' ? <><ul className="evidence">{project.evidence.map(item => <li key={item}>{item}</li>)}<li>Working live deployment evidence unavailable</li></ul>
          {project.links.length > 0 && <div className="actions">{project.links.map(link => <a className="textlink" href={link.href} key={link.href}>{link.label} <ArrowUpRight size={14}/></a>)}</div>}</> : <p>{project.chapters[title] || (title in defaults ? defaults[title as keyof typeof defaults] : 'Public implementation evidence is unavailable for this topic.')}</p>}
          {title === 'Technology selection' && <Stack items={project.stack}/>}
          {featured && title === 'Overview' && <Gallery />}
          {featured && title === 'Architecture' && <Architecture />}
          {featured && title === 'Performance' && <Metrics />}
        </section>)}
      </div>
    </div>
  </>;
}
