import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { BarChart3, Building2, Check, Gift, MapPin, MessageSquare, Network, Package, Route, ShieldCheck, ShoppingCart, Users, Workflow, Plug } from "lucide-react";
import { cn } from "@/lib/utils";
import { integrationLogos } from "../../integration-logos";
import brand from "../../assets/bgless1.png";
import "./block-feature.css";

export type FeatureVariant = "sales" | "dealer" | "employee" | "partner" | "integrations";
export type FeatureCard = { title: string; description: string };
type Props = { variant: FeatureVariant; heading: string; intro: string; cards: FeatureCard[]; className?: string };
const presentation = {
  sales: { label:"Sales operations", domain:ShoppingCart, icons:[ShoppingCart,Package,BarChart3,Gift,MessageSquare,Route], steps:["Capture order","Review stock","Follow status"], art:["build","grid","motion","rewards","orbit","route"] },
  dealer: { label:"Distribution operations", domain:Building2, icons:[ShoppingCart,Package,BarChart3,MessageSquare,Gift,Users], steps:["Receive request","Check availability","Coordinate network"], art:["build","grid","motion","orbit","console","rewards"] },
  employee: { label:"Field team operations", domain:Route, icons:[Route,MapPin,BarChart3,ShoppingCart,MessageSquare,Users], steps:["Plan the route","Prepare for visits","Review the day"], art:["route","grid","motion","console","orbit","build"] },
  partner: { label:"Partner relationships", domain:Gift, icons:[Network,Package,Gift,ShoppingCart,Building2,Users], steps:["Connect partners","Share programs","Review engagement"], art:["orbit","grid","rewards","console","build","route"] },
  integrations: { label:"Connected systems", domain:Plug, icons:[Plug,Network,ShieldCheck,Workflow,MessageSquare,BarChart3], steps:["Map requirements","Connect systems","Review information"], art:["belt","build","grid","orbit","console","motion"] },
} as const;
const workflowSteps: Partial<Record<FeatureVariant, Record<number, readonly string[]>>> = {
  sales:{0:["Capture order","Process request","Follow status"]},
  dealer:{0:["Receive order","Review request","Coordinate supply"],4:["Review sales","Plan incentives","Recognise dealers"]},
  employee:{3:["Customer information","Mobile sales tools","Activity updates"],5:["Prepare the team","Support visits","Review performance"]},
  partner:{3:["Promote products","Support customers","Complete purchase"],4:["Focus on production","Coordinate distribution","Support partners"]},
  integrations:{1:["Map records","Agree workflows","Review setup"],4:["Share updates","Coordinate teams","Connect communication"]},
};
const BELT_PATH="M-40 172C20 172 55 112 185.5 112C316 112 351 172 411 172";

function Card({ children, className }: {children:ReactNode;className?:string}) { return <article className={cn("business-feature-card",className)}>{children}</article>; }
function BaseUiGrid({ Icon }: {Icon:typeof Network}) { return <div className="business-grid-art"><div>{Array.from({length:15},(_,i)=><span key={i}>{i===7?<Icon size={32} strokeWidth={1.5}/>:i%4===0?<span className="business-grid-dot"/>:null}</span>)}</div></div>; }
function FeatureBuild({steps}:{steps:readonly string[]}) { return <div className="business-build-art">{steps.map((step,i)=><div key={step}><span className="business-build-mark"><Check size={16}/></span><span>{step}</span><span className="business-build-line" style={{"--step-delay":`${i*.35}s`} as CSSProperties}/></div>)}</div>; }
function BusinessOrbit({Icon}:{Icon:typeof Network}) { return <div className="business-orbit-art"><div className="business-orbit-ring"/><div className="business-orbit-center"><Icon size={38} strokeWidth={1.4}/></div><span className="business-orbit-node node-one"><Users size={22}/></span><span className="business-orbit-node node-two"><Package size={22}/></span><span className="business-orbit-node node-three"><MessageSquare size={22}/></span></div>; }
function WorkflowConsole({steps}:{steps:readonly string[]}) { return <div className="business-console-art"><header><span>Connected workflow</span><Workflow size={16}/></header>{steps.map(step=><div key={step}><span>{step}</span><Check size={16}/></div>)}</div>; }
function TechBelt({running}:{running:boolean}) {
  const svg=useRef<SVGSVGElement>(null);
  useEffect(()=>{const element=svg.current;if(!element)return;if(running)element.unpauseAnimations?.();else element.pauseAnimations?.();},[running]);
  return <><svg ref={svg} viewBox="0 0 371 258" fill="none" className="business-belt-art"><path d={BELT_PATH} stroke="currentColor" strokeOpacity=".16" strokeWidth="1.5"/>{integrationLogos.slice(0,6).map((logo,i)=><g key={logo.name}><animateMotion dur="24s" begin={`${-i*4}s`} repeatCount="indefinite" calcMode="linear" rotate="0" path={BELT_PATH}/><rect x="-29" y="-23" width="58" height="46" rx="13" fill="white" stroke="#d8e4f3"/><svg x="-22" y="-12" width="44" height="24" viewBox={logo.bounds.join(" ")}><image href={logo.logo} width={logo.source[0]} height={logo.source[1]}/></svg></g>)}</svg><div className="business-belt-still">{integrationLogos.slice(0,6).map(logo=><svg key={logo.name} viewBox={logo.bounds.join(" ")} width="52" height="30"><image href={logo.logo} width={logo.source[0]} height={logo.source[1]}/></svg>)}</div></>;
}
function RouteArt(){return <div className="business-route-art"><svg viewBox="0 0 320 190"><path d="M20 45H300M20 95H300M20 145H300M65 15V175M160 15V175M255 15V175" stroke="currentColor" strokeOpacity=".09" fill="none"/><path d="M65 138Q100 50 160 95T255 45" stroke="currentColor" strokeOpacity=".2" strokeWidth="4" fill="none"/><path className="route-flow" d="M65 138Q100 50 160 95T255 45" stroke="currentColor" strokeWidth="3" strokeDasharray="12 10" fill="none"/>{[[65,138],[160,95],[255,45]].map(([x,y])=><g key={x} transform={`translate(${x},${y})`}><circle r="12" fill="white" stroke="currentColor" strokeWidth="2"/><circle r="4" fill="currentColor"/></g>)}</svg></div>;}
function RewardsArt(){return <div className="business-rewards-art"><span className="business-reward-halo"/><span className="business-reward-core"><Gift size={52} strokeWidth={1.4}/></span><span className="business-reward-token token-left"><Check size={24}/></span><span className="business-reward-token token-right">%</span></div>;}
function FeatureMotion() { return <div className="business-motion-art"><div className="business-motion-brand"><img src={brand} alt="" width="32" height="32"/><span>Connected insights</span></div><div className="business-motion-bars">{[42,66,51,83,63,92,74].map((height,i)=><span key={i} style={{height:`${height}%`,"--bar-delay":`${-i*.3}s`} as CSSProperties}/>)}</div></div>; }

/** Adapted from the supplied feature block with business visuals and per-page layouts. */
export default function Feature({variant,heading,intro,cards,className}:Props){
  const root=useRef<HTMLElement>(null);
  const [running,setRunning]=useState(false);
  const config=presentation[variant];
  useEffect(()=>{
    const element=root.current;if(!element)return;
    let visible=false;
    const reduced=matchMedia("(prefers-reduced-motion: reduce)");
    const sync=()=>setRunning(visible&&!document.hidden&&!reduced.matches);
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();});observer.observe(element);
    document.addEventListener("visibilitychange",sync);reduced.addEventListener("change",sync);
    return()=>{observer.disconnect();document.removeEventListener("visibilitychange",sync);reduced.removeEventListener("change",sync);};
  },[]);
  return <section ref={root} className={cn("block-feature-root",`block-feature-${variant}`,running&&"is-running",className)} aria-labelledby={`block-feature-title-${variant}`}><header className="block-feature-heading"><div><span>{config.label}</span><h2 id={`block-feature-title-${variant}`}>{heading}</h2></div><p>{intro}</p></header><div className="business-feature-grid">{cards.map((card,i)=>{const Icon=config.icons[i%config.icons.length];const art=config.art[i%config.art.length];const steps=workflowSteps[variant]?.[i]??config.steps;return <Card key={card.title} className={`business-feature-${i}`}><div className="business-feature-art" aria-hidden="true">{art==="grid"?<BaseUiGrid Icon={Icon}/>:art==="build"?<FeatureBuild steps={steps}/>:art==="orbit"?<BusinessOrbit Icon={Icon}/>:art==="console"?<WorkflowConsole steps={steps}/>:art==="belt"?<TechBelt running={running}/>:art==="route"?<RouteArt/>:art==="rewards"?<RewardsArt/>:<FeatureMotion/>}</div><div className="business-feature-copy"><Icon size={22} strokeWidth={1.5} aria-hidden="true"/><h3>{card.title}</h3><p>{card.description}</p></div></Card>;})}</div><p className="block-feature-note">Workflow illustrations show capabilities, not live activity or performance results.</p></section>;
}
