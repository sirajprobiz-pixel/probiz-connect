import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { Network, Plug, Layers3, Sparkles } from "lucide-react";
import "./about-hero.css";

const metrics=[
  {value:4,suffix:"",title:"Connect solutions",copy:"Sales, dealers, employees, and partners.",icon:Network},
  {value:25,suffix:"+",title:"Integrations",copy:"Connect the business tools you already use.",icon:Plug},
  {value:1,suffix:"",title:"Connected platform",copy:"Bring your business ecosystem together.",icon:Layers3},
  {value:3,suffix:"",title:"Core priorities",copy:"Digitise. Automate. Optimise.",icon:Sparkles},
];
export function AboutHero(){
  const root=useRef<HTMLDivElement>(null);
  const [visible,setVisible]=useState(false);
  const [progress,setProgress]=useState(1);
  useEffect(()=>{
    const element=root.current;if(!element)return;
    let frame=0;
    const reduced=matchMedia("(prefers-reduced-motion: reduce)");
    const observer=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting)return;
      setVisible(true);observer.disconnect();
      if(reduced.matches)return;
      let start=0;
      setProgress(0);
      const tick=(now:number)=>{if(!start)start=now;const p=Math.min(1,(now-start)/1000);setProgress(1-(1-p)**3);if(p<1&&!document.hidden&&!reduced.matches)frame=requestAnimationFrame(tick);else setProgress(1);};
      frame=requestAnimationFrame(tick);
    },{threshold:.15});observer.observe(element);
    return()=>{observer.disconnect();cancelAnimationFrame(frame);};
  },[]);
  return <section className="about-hero" aria-labelledby="about-hero-title"><div className="about-hero-intro"><span className="ac-kicker">About Probiz Connect</span><h1 id="about-hero-title" tabIndex={-1}>We connect the people<br/>{" "}<em>behind your business.</em></h1><p>We’re an eB2B SaaS provider helping small and mid-sized businesses simplify sales and distribution. Our team brings technology, design, and delivery together to build solutions around your needs.</p><div className="about-hero-actions"><Link className="about-hero-primary" to="/book-a-demo">Explore Probiz Connect</Link><a className="about-hero-secondary" href="#about-our-mission">Meet our purpose</a></div></div><div className="about-hero-metrics-heading"><span>A connected approach to business</span><span>Built for SMEs. Designed to grow with you.</span></div><div ref={root} className={`about-hero-metrics${visible?" is-visible":""}`}><h2 className="about-hero-sr">Probiz Connect at a glance</h2>{metrics.map(({value,suffix,title,copy,icon:Icon},i)=><article key={title} style={{"--about-delay":`${i*90}ms`} as CSSProperties}><div><strong><span aria-hidden="true">{Math.round(value*progress)}{suffix}</span><span className="about-hero-sr">{value}{suffix}</span></strong><Icon size={26} strokeWidth={1.5} aria-hidden="true"/></div><h3>{title}</h3><p>{copy}</p></article>)}</div></section>;
}
