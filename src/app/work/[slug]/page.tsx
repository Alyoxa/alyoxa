import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/layout/Navbar/Navbar";
import Footer from "@/components/layout/Footer/Footer";
import BrandButton from "@/components/ui/BrandButton/BrandButton";
import AlyoxaMark from "@/components/ui/AlyoxaMark/AlyoxaMark";
import { PageStructuredData } from "@/components/seo/StructuredData";
import { pageMetadata } from "@/lib/seo";
import { workProjects } from "../projects";
import { known, caseStudyPath, brandName } from "../known";
import { caseStudyFor } from "../caseStudies";
import "./case-study-page.css";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return workProjects.map((project) => ({ slug: project.id })); }
const find = (slug: string) => workProjects.find((project) => project.id === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = find((await params).slug);
  return project ? pageMetadata(caseStudyPath(project.id)) : {};
}

export default async function CaseStudyPage({ params }: Props) {
  const project = find((await params).slug);
  if (!project) notFound();
  const index = workProjects.indexOf(project);
  const next = workProjects[(index + 1) % workProjects.length];
  const year = known(project.year), location = known(project.location), client = known(project.client);
  const story = caseStudyFor(project.id);
  const brand = brandName(project);
  const facts = [["Client", client], ["Location", location], ["Year", year], ["Scope", project.type.toLowerCase().replace(/(^|\s)\S/g, (c) => c.toUpperCase())]].filter(([, value]) => value) as [string, string][];
  const host = project.liveUrl ? new URL(project.liveUrl).hostname.replace(/^www\./, "") : null;

  return <div className="case-page" id="alyoxa-site">
    <Navbar page="work" />
    <PageStructuredData path={caseStudyPath(project.id)} />
    <main id="main-content" className="case">
      <header className="case__hero case__wrap">
        <nav className="case__crumbs" aria-label="Breadcrumb"><Link href="/work">Work</Link><span aria-hidden="true">/</span><span>{project.name}</span></nav>
        <p className="case__eyebrow"><AlyoxaMark className="case__mark" />{project.isConcept ? "Concept project" : "Client project"} · Case study</p>
        <h1>{project.name}</h1>
        <div className="case__intro">
          <p>{story?.lead ?? project.description}</p>
          <dl className="case__facts">{facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          {project.liveUrl && <BrandButton href={project.liveUrl} target="_blank" rel="noopener" label={`Visit ${host}`} aria-label={`Visit ${host} (opens in a new tab)`} />}
        </div>
      </header>

      <figure className="case__cover case__wrap">
        <Image src={project.image} alt={`${project.name} website by ALYOXA`} width={1920} height={1200} sizes="(max-width: 900px) 100vw, 92vw" priority />
      </figure>

      {story && <>
        <section className="case__wrap case__chapters" aria-label="Project story">
          {([["01", "The challenge", story.challenge], ["02", "Our approach", story.approach]] as const).map(([n, title, text]) => <article key={n} className="case__chapter">
            <header><span>{n}</span><h2>{title}</h2></header>
            <p>{text}</p>
          </article>)}
        </section>

        <section className="case__scope" aria-labelledby="case-scope">
          <div className="case__wrap">
            <header className="case__scope-head"><span>03</span><h2 id="case-scope">What we did</h2><p>{story.scope.length} areas of work for {brand}.</p></header>
            <ol>{story.scope.map((item, i) => <li key={item.title}><span>{String(i + 1).padStart(2, "0")}</span><h3>{item.title}</h3><p>{item.detail}</p></li>)}</ol>
            {!!story.stack?.length && <p className="case__stack"><span>Built with</span>{story.stack.map((tool) => <b key={tool}>{tool}</b>)}</p>}
          </div>
        </section>
      </>}

      {!story && !!project.whatWeDid?.length && <section className="case__wrap case__did" aria-labelledby="case-did">
        <h2 id="case-did">What we did</h2>
        <ol>{project.whatWeDid.map((item, i) => <li key={item}><span>0{i + 1}</span>{item}</li>)}</ol>
      </section>}

      {project.screenshots.length > 0 && <section className="case__wrap case__shots" aria-label={`${project.name} screenshots`}>
        {project.screenshots.map((shot) => <figure key={shot.src}><Image src={shot.src} alt={shot.alt} width={1600} height={1000} sizes="(max-width: 900px) 100vw, 80vw" /><figcaption>{shot.caption}</figcaption></figure>)}
      </section>}

      {story && <section className="case__outcome" aria-labelledby="case-outcome">
        <div className="case__wrap">
          <AlyoxaMark className="case__outcome-mark" />
          <p className="case__outcome-label"><span>04</span> <span id="case-outcome">The outcome</span></p>
          <p className="case__outcome-text">{story.outcome}</p>
          {project.liveUrl && <a className="case__outcome-link" href={project.liveUrl} target="_blank" rel="noopener">See it live at {host} <span aria-hidden="true">↗</span></a>}
        </div>
      </section>}

      {project.testimonial && <figure className="case__wrap case__quote"><blockquote>“{project.testimonial.quote}”</blockquote><figcaption>{project.testimonial.name}, {project.testimonial.role}</figcaption></figure>}

      <section className="case__wrap case__end">
        <Link className="case__next" href={caseStudyPath(next.id)}><span>Next case study</span><strong>{next.name}</strong></Link>
        <div className="case__cta"><h2>Have a project like this?</h2><BrandButton href="/contact" label="Start a project" /></div>
      </section>
    </main>
    <Footer />
  </div>;
}
