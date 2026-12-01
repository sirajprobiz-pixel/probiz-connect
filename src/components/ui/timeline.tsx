// Adapted from the user-supplied Hyperiux Vault timeline: https://vault.hyperiux.com
"use client";

import { useId, useLayoutEffect, useRef, type CSSProperties, type KeyboardEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ArrowLeft, ArrowRight } from "lucide-react";
import "./timeline.css";

gsap.registerPlugin(ScrollTrigger, SplitText);
export type JourneyItem = { id:string; label:string; title:string; content:string };
export type TimelineProps = {
  title:string;
  periodLabel?:string;
  description?:string;
  items:JourneyItem[];
  imageUrl:string;
  imageAlt:string;
  textColor?:string;
  mutedTextColor?:string;
  activeColor?:string;
  backgroundColor?:string;
  duration?:number;
  scrollDuration?:number;
};
export default function Timeline({title,periodLabel,description,items,imageUrl,imageAlt,textColor="#142d4b",mutedTextColor="#64788f",activeColor="#2563c9",backgroundColor="#eef3fa",duration,scrollDuration=1.2}:TimelineProps){
  const id=useId();
  const sectionRef=useRef<HTMLElement>(null);
  const viewportRef=useRef<HTMLDivElement>(null);
  const trackRef=useRef<HTMLDivElement>(null);
  const progressRef=useRef<HTMLSpanElement>(null);
  const railRef=useRef<HTMLSpanElement>(null);
  const previousRef=useRef<HTMLButtonElement>(null);
  const nextRef=useRef<HTMLButtonElement>(null);
  const moveRef=useRef<(direction:number)=>void>(()=>{});
  const revealDuration=Math.max(.2,duration??scrollDuration);

  useLayoutEffect(()=>{
    const section=sectionRef.current,viewport=viewportRef.current,track=trackRef.current;
    if(!section||!viewport||!track)return;
    let alive=true;
    const media=gsap.matchMedia();
    const distance=()=>Math.max(0,track.scrollWidth-viewport.clientWidth);
    const update=(position:number)=>{
      const max=distance();
      const fraction=max?Math.max(0,Math.min(1,position/max)):1;
      if(progressRef.current)progressRef.current.style.transform=`scaleX(${fraction})`;
      if(railRef.current)railRef.current.style.transform=`scaleX(${fraction})`;
      if(previousRef.current)previousRef.current.disabled=position<=3;
      if(nextRef.current)nextRef.current.disabled=position>=max-3;
    };
    document.fonts.ready.then(()=>{
      if(!alive)return;
      media.add({desktop:"(min-width:900px) and (min-height:700px)",reduce:"(prefers-reduced-motion: reduce)",all:"all"},context=>{
        const {desktop,reduce}=context.conditions!;
        let pinned=desktop&&!reduce&&distance()>0;
        section.toggleAttribute("data-pinned",pinned);
        const sticky=section.querySelector<HTMLElement>(".journey-sticky");
        if(pinned && sticky && sticky.scrollHeight>innerHeight+2){
          pinned=false;
          section.removeAttribute("data-pinned");
        }
        const splits:SplitText[]=[];
        let observer:ResizeObserver|undefined;
        let nativeScroll:(()=>void)|undefined;
        let refreshFrame=0;
        if(pinned){
          viewport.scrollLeft=0;
          const size=()=>{section.style.height=`${innerHeight+distance()}px`;};
          size();
          const slide=gsap.to(track,{
            x:()=>-distance(),ease:"none",
            scrollTrigger:{trigger:section,start:"top top",end:()=>`+=${distance()}`,scrub:true,invalidateOnRefresh:true,onRefreshInit:size},
            onUpdate:()=>update(-Number(gsap.getProperty(track,"x"))),
          });
          const cards=Array.from(track.querySelectorAll<HTMLElement>(".journey-item"));
          cards.forEach(card=>{
            const heading=card.querySelector<HTMLElement>(".journey-item-title")!;
            const description=card.querySelector<HTMLElement>(".journey-item-description")!;
            const titleSplit=new SplitText(heading,{type:"lines",mask:"lines"});
            const copySplit=new SplitText(description,{type:"lines",mask:"lines"});
            splits.push(titleSplit,copySplit);
            gsap.timeline({scrollTrigger:{trigger:card,containerAnimation:slide,start:"left 105%",end:"left 80%",scrub:.35}})
              .fromTo(card.querySelector(".journey-stem"),{scaleY:0},{scaleY:1,duration:.4})
              .fromTo(card.querySelector(".journey-dot"),{scale:0},{scale:1,duration:.4},"<")
              .fromTo([...titleSplit.lines,...copySplit.lines],{yPercent:110},{yPercent:0,duration:revealDuration,stagger:.06,ease:"power2.out"},"<+.1");
          });
          moveRef.current=direction=>{
            const offset=-Number(gsap.getProperty(track,"x"));
            const amount=Math.min(viewport.clientWidth*.65,580);
            const target=Math.max(0,Math.min(distance(),offset+direction*amount));
            window.scrollTo({top:window.scrollY+section.getBoundingClientRect().top+target,behavior:"smooth"});
          };
          let width=viewport.clientWidth,height=innerHeight;
          observer=new ResizeObserver(()=>{
            if(width===viewport.clientWidth&&height===innerHeight)return;
            width=viewport.clientWidth;height=innerHeight;
            cancelAnimationFrame(refreshFrame);
            refreshFrame=requestAnimationFrame(()=>ScrollTrigger.refresh());
          });
          observer.observe(viewport);
        }else{
          section.style.height="";
          gsap.set(track,{clearProps:"transform"});
          nativeScroll=()=>update(viewport.scrollLeft);
          viewport.addEventListener("scroll",nativeScroll,{passive:true});
          observer=new ResizeObserver(nativeScroll);
          observer.observe(viewport);
          moveRef.current=direction=>viewport.scrollBy({left:direction*Math.min(viewport.clientWidth*.8,500),behavior:reduce?"instant":"smooth"});
        }
        update(0);
        return ()=>{
          cancelAnimationFrame(refreshFrame);
          observer?.disconnect();
          if(nativeScroll)viewport.removeEventListener("scroll",nativeScroll);
          splits.forEach(split=>split.revert());
          section.removeAttribute("data-pinned");
          section.style.height="";
          moveRef.current=()=>{};
        };
      },section);
      ScrollTrigger.refresh();
    });
    return ()=>{alive=false;media.revert();};
  },[items,revealDuration]);

  function handleKeys(event:KeyboardEvent<HTMLDivElement>){
    if(event.target!==event.currentTarget)return;
    if(event.key!=="ArrowRight"&&event.key!=="ArrowLeft")return;
    event.preventDefault();moveRef.current(event.key==="ArrowRight"?1:-1);
  }
  const style={color:textColor,backgroundColor,"--journey-active":activeColor,"--journey-muted":mutedTextColor} as CSSProperties;
  return <section className="probiz-journey" ref={sectionRef} style={style} aria-labelledby={`${id}-title`}>
    <div className="journey-sticky">
      <header className="journey-heading"><div><span className="ac-kicker">{periodLabel}</span><h2 id={`${id}-title`}>{title}</h2></div><p>{description}</p></header>
      <div className="journey-viewport" ref={viewportRef} tabIndex={0} role="region" aria-label="How Probiz Connect works. Use arrow keys or the navigation buttons to explore." onKeyDown={handleKeys}>
        <div className="journey-track" ref={trackRef}>
          <figure className="journey-image"><img src={imageUrl} alt={imageAlt} loading="lazy" decoding="async" width={400} height={440}/><figcaption>Digitise. Automate. Optimise.</figcaption></figure>
          <div className="journey-items-wrap"><div className="journey-rail" aria-hidden="true"><span ref={railRef}/></div><ol className="journey-items">{items.map((item,index)=><li className={`journey-item ${index%2?"journey-bottom":"journey-top"}`} key={item.id}><span className="journey-dot" aria-hidden="true"/><span className="journey-stem" aria-hidden="true"/><div className="journey-copy"><span className="journey-label">{item.label}</span><h3 className="journey-item-title">{item.title}</h3><p className="journey-item-description">{item.content}</p></div></li>)}</ol></div>
        </div>
      </div>
      <nav className="journey-navigation" aria-label="Business journey controls"><span><span className="journey-scroll-hint">Scroll to connect the story</span><span className="journey-swipe-hint">Swipe or use the arrows</span></span><div className="journey-progress" aria-hidden="true"><span ref={progressRef}/></div><button ref={previousRef} type="button" aria-label="Previous connections" onClick={()=>moveRef.current(-1)}><ArrowLeft size={18} aria-hidden="true"/></button><button ref={nextRef} type="button" aria-label="Next connections" onClick={()=>moveRef.current(1)}><ArrowRight size={18} aria-hidden="true"/></button></nav>
    </div>
  </section>;
}
