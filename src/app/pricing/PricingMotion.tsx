"use client";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { animateInnerPage } from "@/components/motion/InnerPageMotion/InnerPageMotion";
gsap.registerPlugin(useGSAP);
export default function PricingMotion() {
  useGSAP(() => animateInnerPage(".pricing-page"));
  return null;
}
