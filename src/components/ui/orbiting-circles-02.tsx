import { useEffect, useRef, useState, type CSSProperties } from "react";
import ParticleSphereAnimation from "./orbiting-circles-02-utils/particalsphear";
import { integrationLogos } from "../../integration-logos";
import brand from "../../assets/bgless1.png";
import "./orbiting-circles-02.css";

export default function OrbitingCirclesGlobe() {
  const root=useRef<HTMLDivElement>(null);
  const [running,setRunning]=useState(false);
  useEffect(()=>{
    const element=root.current;
    if(!element)return;
    let visible=false;
    const reduced=matchMedia("(prefers-reduced-motion: reduce)");
    const sync=()=>setRunning(visible&&!document.hidden&&!reduced.matches);
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();});
    observer.observe(element);
    document.addEventListener("visibilitychange",sync);
    reduced.addEventListener("change",sync);
    return ()=>{observer.disconnect();document.removeEventListener("visibilitychange",sync);reduced.removeEventListener("change",sync);};
  },[]);
  return <div ref={root} className={`integration-orbit${running?" is-running":""}`} role="img" aria-label="Probiz Connect connects with Tally, Zoho, SAP, QuickBooks, Freshworks, Razorpay, IndiaMART, and WhatsApp">
    <div className="integration-orbit-sphere"><ParticleSphereAnimation/></div>
    {[0,1,2].map(ring=><div className={`integration-orbit-ring orbit-ring-${ring}`} key={ring} aria-hidden="true">{integrationLogos.filter((_,i)=>i%3===ring).map((logo,i,group)=><div className="integration-orbit-arm" key={logo.name} style={{"--angle":`${-65+i*130/Math.max(1,group.length-1)}deg`,"--duration":`${26+ring*8}s`,"--direction":ring%2?"reverse":"normal"} as CSSProperties}><div className="integration-orbit-badge"><svg viewBox={logo.bounds.join(" ")} width="42" height="26"><image href={logo.logo} width={logo.source[0]} height={logo.source[1]}/></svg></div></div>)}</div>)}
    <div className="integration-orbit-brand" aria-hidden="true"><img src={brand} alt="" width="44" height="44"/><span>Probiz Connect</span><small>Your connected business ecosystem</small></div>
  </div>;
}
