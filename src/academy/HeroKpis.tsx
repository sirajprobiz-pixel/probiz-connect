import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Network, Layers3, Sparkles } from "lucide-react";
import "./hero-kpis.css";

export type HeroMetric={value:string|number; suffix?:string; label:string; copy:string};
const platform:HeroMetric[]=[{value:4,label:"Connect solutions",copy:"Sales, dealers, employees, and partners."},{value:25,suffix:"+",label:"Integrations",copy:"Connect your existing business tools."},{value:1,label:"Cloud platform",copy:"A shared view of your business ecosystem."}];
function metricsFor(tag:string,title:string):HeroMetric[]{
  if(tag==="Company information")return title.includes("privacy")?[{value:"You",label:"Your enquiry details",copy:"Information used to respond to your request."},{value:"Opt-in",label:"Product news",copy:"Newsletter updates are optional."},{value:"Email",label:"Privacy questions",copy:"Contact the team about your information."}]:[{value:"Demo",label:"By arrangement",copy:"Your session is confirmed with our team."},{value:"Scope",label:"Agreed together",copy:"Discuss service capabilities and pricing."},{value:"Terms",label:"Service information",copy:"Contact us for complete agreements."}];
  if(tag==="Our Team")return [{value:6,label:"Team profiles",copy:"Meet the people behind Probiz Connect."},{value:4,label:"Core disciplines",copy:"Architecture, development, design, and delivery."},{value:1,label:"Shared mission",copy:"Simplify sales and distribution for SMEs."}];
  if(tag==="Built for scale")return [platform[0],{value:3,label:"Solution plans",copy:"Explore sales, dealer, and partner needs."},platform[1]];
  if(tag==="Cutting-edge technology")return [{value:3,label:"Capability areas",copy:"User management, integrations, and automation."},platform[1],platform[0]];
  if(tag==="Employee Connect")return [{value:"Visits",label:"Customer activity",copy:"Prepare for meaningful customer conversations."},{value:"Routes",label:"Field coverage",copy:"Give daily visits a clearer direction."},{value:"Teams",label:"Performance insights",copy:"Support representatives and managers."}];
  if(tag==="Company Brochure")return [platform[0],{value:3,label:"Core priorities",copy:"Digitise. Automate. Optimise."},platform[1]];
  return platform;
}
const icons=[Network,Layers3,Sparkles];
export function HeroKpis({tag,title,metrics:providedMetrics}:{tag:string;title:string;metrics?:HeroMetric[]}){
  const root=useRef<HTMLDivElement>(null);
  const [visible,setVisible]=useState(false);
  const [progress,setProgress]=useState(1);
  const metrics=providedMetrics ?? metricsFor(tag,title);
  useEffect(()=>{
    setVisible(false);setProgress(1);
    const element=root.current;if(!element)return;
    let frame=0;
    const reduced=matchMedia("(prefers-reduced-motion: reduce)");
    const observer=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting)return;
      setVisible(true);observer.disconnect();
      if(reduced.matches)return;
      setProgress(0);let start=0;
      const tick=(now:number)=>{if(!start)start=now;const p=Math.min(1,(now-start)/900);setProgress(1-(1-p)**3);if(p<1&&!document.hidden&&!reduced.matches)frame=requestAnimationFrame(tick);else setProgress(1);};frame=requestAnimationFrame(tick);
    },{threshold:.15});observer.observe(element);return()=>{observer.disconnect();cancelAnimationFrame(frame);};
  },[tag,title]);
  return <div ref={root} className={`remaining-hero-kpis${visible?" is-visible":""}`} aria-label={`${tag} at a glance`}>{metrics.map((metric,i)=>{const Icon=icons[i % icons.length];return <article key={metric.label} style={{"--hero-kpi-delay":`${i*100}ms`} as CSSProperties}><Icon size={24} strokeWidth={1.6} aria-hidden="true"/><strong><span aria-hidden="true">{typeof metric.value==="number"?Math.round(metric.value*progress):metric.value}{metric.suffix}</span><span className="remaining-hero-sr">{metric.value}{metric.suffix}</span></strong><h2>{metric.label}</h2><p>{metric.copy}</p></article>;})}</div>;
}
