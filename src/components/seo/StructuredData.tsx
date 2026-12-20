import { absoluteUrl, seoPages, siteUrl, type PublicPath } from "@/lib/seo";
import { studioContact } from "@/lib/studioContact";
import { serviceDisciplines } from "@/lib/serviceDisciplines";
import { workProjects } from "@/app/work/projects";
import { brandName, caseStudyPath, known } from "@/app/work/known";
import { insights, insightPath, insightWordCount } from "@/lib/insights";
import { markets } from "@/lib/markets";
import { launchBundle, pricingFaqs, pricingTabs } from "@/lib/pricing";
const areaServed=markets.filter(market=>!market.city).map(market=>({"@type":"Country",name:market.country}));
const knowsAbout=["Web design","Website development","Brand identity","Creative technology","Interactive websites","3D web experiences","UX design","Product design","Next.js development"];
const organizationId=absoluteUrl("/#organization");
const websiteId=absoluteUrl("/#website");
function JsonLd({id,graph}:{id:string;graph:Record<string,unknown>[]}) {
 return <script id={id} type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({"@context":"https://schema.org","@graph":graph}).replace(/</g,"\\u003c")}}/>;
}
export function SiteStructuredData(){return <JsonLd id="alyoxa-entity-schema" graph={[
 {"@type":"Organization","@id":organizationId,name:"ALYOXA",url:siteUrl,knowsAbout,slogan:"Creative technology studio",description:seoPages["/"].description,logo:{"@type":"ImageObject",url:absoluteUrl("/images/logo-icon.svg")},email:studioContact.email,sameAs:studioContact.socials.map(social=>social.href),contactPoint:[studioContact.uk,studioContact.pk].map(contact=>({"@type":"ContactPoint",contactType:"Project enquiries via WhatsApp",telephone:contact.display.replace(/ /g,""),url:contact.href,email:studioContact.email,availableLanguage:["English"]})),areaServed},
 {"@type":"WebSite","@id":websiteId,url:siteUrl,name:"ALYOXA",description:seoPages["/"].description,inLanguage:"en",publisher:{"@id":organizationId}},
 ]}/>;}
export function PageStructuredData({path}:{path:PublicPath}){
 const page=seoPages[path],url=absoluteUrl(path),pageId=`${url}#webpage`;
 const graph:Record<string,unknown>[]=[{"@type":page.type,"@id":pageId,url,name:page.title,description:page.description,inLanguage:"en",isPartOf:{"@id":websiteId},about:{"@id":organizationId},publisher:{"@id":organizationId}}];
 if(path!=="/"){
  const breadcrumbId=`${url}#breadcrumb`;
  graph[0].breadcrumb={"@id":breadcrumbId};
  const parent=path.startsWith("/insights/")?{name:"Insights",path:"/insights"}:path.startsWith("/work/")?{name:"Work",path:"/work"}:null;
  graph.push({"@type":"BreadcrumbList","@id":breadcrumbId,itemListElement:[{"@type":"ListItem",position:1,name:"Home",item:siteUrl},...(parent?[{"@type":"ListItem",position:2,name:parent.name,item:absoluteUrl(parent.path)}]:[]),{"@type":"ListItem",position:parent?3:2,name:page.name,item:url}]});
 }
 if(path==="/services"){
  const services=serviceDisciplines.map(service=>({"@type":"Service","@id":`${url}#${service.id}`,name:service.title,serviceType:service.title,url:`${url}#${service.id}`,description:service.description,provider:{"@id":organizationId},areaServed}));
  graph.push(...services,{"@type":"ItemList","@id":`${url}#disciplines`,name:"ALYOXA services",itemListElement:services.map((service,index)=>({"@type":"ListItem",position:index+1,item:{"@id":service["@id"]}}))});
  graph[0].mainEntity={"@id":`${url}#disciplines`};
 }
 if(path==="/pricing"){
  const offers:Record<string,unknown>[]=pricingTabs.flatMap(tab=>tab.plans.map(plan=>({"@type":"Offer",name:`${tab.label}: ${plan.name}`,description:plan.pitch,url:`${url}#pricing-panel-${tab.id}`,priceCurrency:"USD",...(plan.from?{priceSpecification:{"@type":"PriceSpecification",minPrice:plan.price,priceCurrency:"USD"}}:plan.billing==="month"?{price:plan.price,priceSpecification:{"@type":"UnitPriceSpecification",price:plan.price,priceCurrency:"USD",unitText:"MONTH"}}:{price:plan.price}),itemOffered:{"@type":"Service",name:`${plan.name} (${tab.label})`,serviceType:tab.label,provider:{"@id":organizationId}}})));
  offers.push({"@type":"Offer",name:launchBundle.name,description:launchBundle.pitch,url,priceCurrency:"USD",price:launchBundle.price,itemOffered:{"@type":"Service",name:launchBundle.name,serviceType:launchBundle.includes.join(", "),provider:{"@id":organizationId}}});
  graph.push({"@type":"OfferCatalog","@id":`${url}#catalog`,name:"ALYOXA pricing",numberOfItems:offers.length,itemListElement:offers},{"@type":"FAQPage","@id":`${url}#faq`,inLanguage:"en",mainEntity:pricingFaqs.map(faq=>({"@type":"Question",name:faq.question,acceptedAnswer:{"@type":"Answer",text:faq.answer}}))});
  graph[0].mainEntity={"@id":`${url}#catalog`};
 }
 if(path==="/work"){
  graph.push({"@type":"ItemList","@id":`${url}#portfolio`,name:"ALYOXA client portfolio",itemListElement:workProjects.map((project,index)=>({"@type":"ListItem",position:index+1,url:absoluteUrl(caseStudyPath(project.id)),name:`${brandName(project)} case study`}))});
  graph[0].mainEntity={"@id":`${url}#portfolio`};
 }
 if(path==="/insights"){
  graph.push({"@type":"Blog","@id":`${url}#journal`,name:"ALYOXA Insights",url,description:page.description,publisher:{"@id":organizationId},blogPost:insights.map(post=>({"@id":`${absoluteUrl(insightPath(post.slug))}#article`}))});
  graph[0].mainEntity={"@id":`${url}#journal`};
 }
 const project=workProjects.find(item=>caseStudyPath(item.id)===path);
 if(project){
  const workId=`${url}#work`,year=known(project.year),client=brandName(project);
  graph[0].mainEntity={"@id":workId};
  graph.push({"@type":"CreativeWork","@id":workId,url,name:`${client}: ${project.type.toLowerCase()}`,description:project.description,genre:project.type,keywords:(project.services??project.categories).join(", "),image:absoluteUrl(project.image),creator:{"@id":organizationId},...(year?{dateCreated:year}:{}),about:{"@type":"Organization",name:client,...(project.liveUrl?{url:project.liveUrl}:{}),...(known(project.location)?{location:known(project.location)}:{})},...(project.liveUrl?{sameAs:project.liveUrl}:{})});
 }
 const market=markets.find(item=>item.path===path);
 if(market){
  graph[0].inLanguage=market.lang;
  graph.push({"@type":"Service","@id":`${url}#service`,name:market.name,serviceType:"Web design and branding",description:market.description,provider:{"@id":organizationId},areaServed:market.city?{"@type":"City",name:market.city,containedInPlace:{"@type":"Country",name:market.country}}:{"@type":"Country",name:market.country},availableLanguage:market.lang});
 }
 const faqs=market?.faqs??insights.find(item=>insightPath(item.slug)===path)?.questions;
 if(faqs?.length)graph.push({"@type":"FAQPage","@id":`${url}#faq`,inLanguage:market?.lang??"en",mainEntity:faqs.map(faq=>({"@type":"Question",name:faq.question,acceptedAnswer:{"@type":"Answer",text:faq.answer}}))});
 const post=insights.find(item=>insightPath(item.slug)===path);
 if(post){
  const articleId=`${url}#article`;
  graph[0].mainEntity={"@id":articleId};
  graph.push({"@type":"BlogPosting","@id":articleId,url,headline:post.title,description:post.description,datePublished:`${post.date}T00:00:00+05:00`,dateModified:`${post.date}T00:00:00+05:00`,inLanguage:"en",articleSection:post.category,wordCount:insightWordCount(post),author:{"@type":"Organization","@id":organizationId,name:"ALYOXA",url:absoluteUrl("/about")},publisher:{"@id":organizationId},mainEntityOfPage:{"@id":pageId},isPartOf:{"@type":"Blog","@id":`${absoluteUrl("/insights")}#journal`,name:"ALYOXA Insights",url:absoluteUrl("/insights")},image:absoluteUrl("/opengraph-image.png")});
 }
 return <JsonLd id="alyoxa-page-schema" graph={graph}/>;
}
