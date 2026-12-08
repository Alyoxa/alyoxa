import type { CSSProperties } from "react";
import AlyoxaMark from "@/components/ui/AlyoxaMark/AlyoxaMark";
import "./ServiceCardArtwork.css";
import "./ServiceStudios.css";

type Kind = "brand" | "digital" | "product" | "technology";

/** Small, tangible demonstrations of each discipline, rather than unrelated cover art. */
export default function ServiceCardArtwork({ kind }: { kind: Kind }) {
  return <div className={`services-art service-demo service-demo--${kind}`} aria-hidden="true">
    <span className="service-demo__grid" />
    {kind === "brand" && <div className="service-demo__identity">
      <span className="service-demo__logo-tile"><AlyoxaMark /><span>ALYOXA</span></span>
      <span className="service-demo__specimen"><span>Aa</span><i /><i /><i /><i /></span>
      <span className="service-demo__identity-foot"><span>FORM / FEELING</span><span>01—Aa</span></span>
      <span className="service-demo__swatches"><i /><i /><i /><span>One identity.<br />Every expression.</span></span>
    </div>}
    {kind === "digital" && <div className="service-demo__web">
      <span className="service-demo__browser"><span className="service-demo__chrome"><i /><i /><i /><span>YOUR NEXT CHAPTER</span></span><span className="service-demo__web-body"><span>Make an<br /><em>impression.</em></span><i className="service-demo__sculpture" /><span className="service-demo__web-cta">Discover the difference ↗</span></span></span>
      <span className="service-demo__web-note">DESIGNED TO BE FELT <i /></span>
      <span className="service-demo__mobile-browser"><i /><span>Small screen.<br /><em>Big feeling.</em></span><b /></span>
      <span className="service-demo__cursor">↖</span>
    </div>}
    {kind === "product" && <div className="service-demo__product">
      <span className="service-demo__phone"><span className="service-demo__notch" /><span className="service-demo__phone-top">Your workspace <i>↗</i></span><strong>A little<br />more clarity.</strong><span className="service-demo__chart"><i /><i /><i /><i /><i /><i /></span><span className="service-demo__task"><i /> Make your next move <span>→</span></span><span className="service-demo__phone-nav"><i /><i /><i /></span></span>
      <span className="service-demo__notification"><i>✓</i><span>Less friction.<small>More possibility.</small></span></span>
      <span className="service-demo__product-cursor">↖</span>
    </div>}
    {kind === "technology" && <div className="service-demo__technology">
      <div className="service-demo__particles">{Array.from({length:64},(_,index)=>{
        const row=Math.floor(index/8),column=index%8;
        return <i key={index} style={{"--column":column,"--row":row,"--depth":Math.sin(column*.8+row*.65)*18,"--delay":`${(row+column)*-.18}s`} as CSSProperties} />;
      })}</div>
      <span className="service-demo__code">IDEA → INTERACTION<span><i /> POSSIBILITY: OPEN</span></span>
    </div>}
  </div>;
}
