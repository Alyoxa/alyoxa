import type { Metadata } from "next";
import pages from "./seo-pages.json";
import { studioContact } from "./studioContact";
import { insights, insightPath } from "./insights";
import { markets } from "./markets";
import { workProjects } from "@/app/work/projects";
import { caseStudyPath, caseStudySeo } from "@/app/work/known";
export type PublicPath = keyof typeof pages | `/insights/${string}` | `/web-design-agency/${string}` | `/fr/${string}` | `/work/${string}`;
type SeoPage = { name: string; title: string; description: string; type: string; lastModified?: string };
export const seoPages: Record<string, SeoPage> = {
 ...pages,
 ...Object.fromEntries(insights.map(post => [insightPath(post.slug), {
  name: post.title, title: post.seoTitle, description: post.description,
  type: "WebPage", lastModified: post.date,
 }])),
 ...Object.fromEntries(markets.map(market => [market.path, { name: market.name, title: market.title, description: market.description, type: "WebPage" }])),
 ...Object.fromEntries(workProjects.map(project => [caseStudyPath(project.id), caseStudySeo(project)])),
};
/* hreflang cluster: each market page names its siblings, so Google shows the right country's page. */
const marketLanguages = { ...Object.fromEntries(markets.filter(market => !market.city).map(market => [market.lang === "fr" ? "fr-FR" : `en-${market.countryCode}`, market.path])), "x-default": "/" };
export const siteUrl = studioContact.website;
export const absoluteUrl = (path:string) => new URL(path, `${siteUrl}/`).href;
export const isIndexableDeployment = () => process.env.SEO_INDEXING_DISABLED !== "true" && (!process.env.CONTEXT || process.env.CONTEXT === "production");
export const socialImage = {url:absoluteUrl("/opengraph-image.png"),width:1734,height:907,alt:"ALYOXA creative technology studio: web design, development, brand systems, and digital experiences",type:"image/png"};
export function pageMetadata(path:PublicPath):Metadata {
 const page=seoPages[path];
 if (!page) throw new Error(`Unknown SEO route: ${path}`);
 const post = insights.find(item => insightPath(item.slug) === path);
 const market = markets.find(item => item.path === path);
 return {
  title:{absolute:page.title},description:page.description,
  alternates:{canonical:absoluteUrl(path),...(market&&!market.city?{languages:Object.fromEntries(Object.entries(marketLanguages).map(([lang,href])=>[lang,absoluteUrl(href)]))}:{})},
  robots:{index:isIndexableDeployment(),follow:true,googleBot:{index:isIndexableDeployment(),follow:true,"max-image-preview":"large","max-snippet":-1,"max-video-preview":-1}},
  openGraph:{type:post?"article":"website",siteName:"ALYOXA",locale:market?.locale??"en_GB",url:absoluteUrl(path),title:page.title,description:page.description,images:[socialImage],...(post?{publishedTime:`${post.date}T00:00:00+05:00`,modifiedTime:`${post.date}T00:00:00+05:00`,authors:[absoluteUrl("/about")],section:post.category}:{})},
  twitter:{card:"summary_large_image",title:page.title,description:page.description,images:[{url:socialImage.url,alt:socialImage.alt}]},
 };
}
