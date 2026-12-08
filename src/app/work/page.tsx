import { pageMetadata } from "@/lib/seo";
import { PageStructuredData } from "@/components/seo/StructuredData";
import InnerPageMotion from "@/components/motion/InnerPageMotion/InnerPageMotion";
import Navbar from "@/components/layout/Navbar/Navbar";
import Footer from "@/components/layout/Footer/Footer";
import BrandButton from "@/components/ui/BrandButton/BrandButton";
import "@/components/ui/InnerPageHeading/InnerPageHeading.css";
import Link from "next/link";
import WorkGallery from "./WorkGallery";
import { workProjects } from "./projects";
import { brandName, caseStudyPath, known } from "./known";
import "./work-page.css";
export const metadata = pageMetadata("/work");
export default function WorkPage() {
 return <div className="work-page" id="alyoxa-site"><Navbar page="work" /><PageStructuredData path="/work"/><main data-motion-pending id="main-content"><header className="work-page__hero work-page__wrap"><p className="work-page__eyebrow"><span>SELECTED WORK</span><span>BRAND / DIGITAL / PRODUCT</span></p><h1 className="inner-page-heading"><span className="inner-hero-line"><span className="inner-hero-ink">Ideas made</span></span><span className="inner-hero-line"><span className="inner-hero-ink"><em>unmistakable.</em></span></span></h1><div className="work-page__hero-bottom"><span>A POINT OF VIEW. IN EVERY PIXEL.</span><p>Different ambitions. Distinctive expressions. A look at the identities, experiences, and products we bring to life.</p></div></header><WorkGallery /><nav className="work-page__cases work-page__wrap" aria-labelledby="case-index-title"><p className="work-page__eyebrow" id="case-index-title">CASE STUDIES / {String(workProjects.length).padStart(2,"0")}</p><ol>{workProjects.map((project,index)=><li key={project.id}><Link href={caseStudyPath(project.id)}><span>{String(index+1).padStart(2,"0")}</span><strong>{brandName(project)}</strong><em>{project.type}{known(project.location)?` / ${known(project.location)}`:""}</em><i aria-hidden="true">→</i></Link></li>)}</ol></nav><section className="work-page__closing work-page__wrap"><p className="work-page__eyebrow">THE NEXT CHAPTER</p><h2>Your ambition.<br /><em>Our next collaboration.</em></h2><BrandButton href="/contact" label="Let's make it happen" /></section></main><InnerPageMotion selector=".work-page"/><Footer /></div>;
}
