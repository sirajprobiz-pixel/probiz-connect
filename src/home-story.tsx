import { useId, useState, type KeyboardEvent } from "react";
import { createRoot } from "react-dom/client";
import { ArrowUpRight, Check, PackageCheck, Route, ShoppingBag, Gift, Building2, Network, Users, ArrowRight } from "lucide-react";
import { Reveal } from "./components/Reveal";
import salesArt from "./assets/sales1.png";
import deliveryArt from "./assets/blog1.jpeg";
import fieldArt from "./assets/emp.png";
import partnerArt from "./assets/partner1.webp";
import "./home-story.css";

const workflows = [
  { label:"Capture the order", icon:ShoppingBag, image:salesArt, alt:"Business buyers and sales representatives staying connected", tag:"Sales Connect", title:"A customer order starts the connection.", copy:"Bring sales orders into one shared workflow. Your team can process requests and follow their status without passing updates between disconnected tools.", points:["Capture and process customer orders", "Keep sales teams informed as orders progress", "Use sales trends to plan the next move"], href:"/features/sales-connect", next:"Next, connect the order to your distribution network." },
  { label:"Connect distribution", icon:PackageCheck, image:deliveryArt, alt:"Distribution representative coordinating product deliveries", tag:"Dealer Connect", title:"Give your network a clearer picture.", copy:"Connect dealers, distributors, and stockists around orders and inventory. Centralised information helps your team see what needs attention and coordinate the next step.", points:["Monitor stock availability across your network", "Follow order and payment status", "Review dealer activity and performance"], href:"/features/dealer-connect", next:"Then, give field teams the context to act." },
  { label:"Equip the field team", icon:Route, image:fieldArt, alt:"Field representative following a planned customer visit checklist", tag:"Employee Connect", title:"Turn a daily plan into purposeful visits.", copy:"Help representatives organise customer visits with route planning, mobile customer access, and performance tracking. Keep field activity connected to the people coordinating it.", points:["Plan routes and customer visits", "Access customer information on the move", "Track individual and team performance"], href:"/features/employee-connect", next:"Finally, keep your partners engaged in the journey." },
  { label:"Strengthen loyalty", icon:Gift, image:partnerArt, alt:"Partners joining pieces of a shared customer ecosystem", tag:"Partner Connect", title:"Make the next connection worth building.", copy:"Support channel partners with loyalty programs, rewards, and campaign communication. Bring partner activity into the wider view of your business.", points:["Create partner loyalty and reward programs", "Coordinate promotions and campaigns", "Review engagement and partner performance"], href:"/features/partner-connect", next:"One connected view, from the first order to the next opportunity." },
];
function Workday() {
  const [active,setActive] = useState(0);
  const id=useId();
  const step=workflows[active];
  function handleKeys(event:KeyboardEvent<HTMLButtonElement>,index:number) {
    let next=index;
    if(event.key==="ArrowRight") next=(index+1)%workflows.length;
    else if(event.key==="ArrowLeft") next=(index+workflows.length-1)%workflows.length;
    else if(event.key==="Home") next=0;
    else if(event.key==="End") next=workflows.length-1;
    else return;
    event.preventDefault();setActive(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  }
  return <section className="home-story story-workday" id="connected-workday" aria-labelledby="workday-title">
    <Reveal className="story-heading"><div><span className="home-kicker">How it comes together</span><h2 id="workday-title">One workday.<br /><em>Every connection counts.</em></h2></div><p>Follow a typical journey through your business. Select a step to see how the four Connect solutions support the people behind it.</p></Reveal>
    <div className="workday-tabs" role="tablist" aria-label="Explore a connected workday">{workflows.map((item,index)=>{const Icon=item.icon;return <button key={item.label} type="button" role="tab" id={`${id}-tab-${index}`} aria-selected={active===index} aria-controls={`${id}-panel`} tabIndex={active===index?0:-1} onClick={()=>setActive(index)} onKeyDown={event=>handleKeys(event,index)}><span className="workday-step">0{index+1}</span><Icon size={18} aria-hidden="true"/><span>{item.label}</span></button>;})}</div>
    <div className="workday-panel" role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`} tabIndex={0}>
      <div className="workday-art"><img key={step.image} src={step.image} alt={step.alt} width={640} height={400} loading="lazy" decoding="async"/><span className="workday-art-label"><span/> {step.tag}</span></div>
      <div className="workday-copy" key={step.label}><span className="home-kicker">0{active+1} / {step.tag}</span><h3>{step.title}</h3><p>{step.copy}</p><ul>{step.points.map(point=><li key={point}><Check size={16} aria-hidden="true"/>{point}</li>)}</ul><a className="story-link" href={step.href}>Explore {step.tag}<ArrowUpRight size={18} aria-hidden="true"/></a></div>
    </div>
    <div className="workday-footer"><span>{step.next}</span><button type="button" onClick={()=>setActive((active+1)%workflows.length)}>{active===3?"Start again":"Next connection"}<ArrowRight size={17} aria-hidden="true"/></button></div>
  </section>;
}
const roles=[
  {icon:Building2,tag:"For founders & business owners",title:"See how your business connects.",copy:"Bring sales, distribution, and partner activity into a clearer view. Start with the workflows that need your attention, then explore the wider platform.",points:["Sales trends and business performance","A connected view of teams and networks"],link:"/platform",label:"Explore the platform"},
  {icon:Network,tag:"For distribution leaders",title:"Keep your network moving together.",copy:"Coordinate dealers, distributors, and stockists with shared order and inventory information. Understand network activity and identify where follow-up is needed.",points:["Order and inventory visibility","Dealer performance and incentive programs"],link:"/features/dealer-connect",label:"Explore Dealer Connect"},
  {icon:Users,tag:"For sales & field managers",title:"Give every visit more direction.",copy:"Connect field plans with customer information and team performance. Help representatives prepare for their day and keep managers informed about activity.",points:["Route planning and mobile customer access","Individual and team performance tracking"],link:"/features/employee-connect",label:"Explore Employee Connect"},
];
function RoleGuide(){return <section className="home-story story-roles" id="built-for-your-role" aria-labelledby="roles-title"><Reveal className="story-heading"><div><span className="home-kicker">Find your starting point</span><h2 id="roles-title">Different responsibilities.<br/><em>A shared direction.</em></h2></div><p>Start with the challenges closest to your role. Explore the solution that helps your team connect its day-to-day work.</p></Reveal><div className="story-role-grid">{roles.map((role,index)=>{const Icon=role.icon;return <Reveal className="story-role-card" key={role.tag} delay={index*.08}><span className="story-role-icon"><Icon size={25} aria-hidden="true"/></span><span className="home-kicker">{role.tag}</span><h3>{role.title}</h3><p>{role.copy}</p><ul>{role.points.map(point=><li key={point}><Check size={15} aria-hidden="true"/>{point}</li>)}</ul><a className="story-link" href={role.link}>{role.label}<ArrowUpRight size={17} aria-hidden="true"/></a></Reveal>;})}</div></section>;}
const onboarding=[
  {title:"Start with your business",copy:"Tell us how orders move through your business, who uses your systems, and where your team spends time coordinating work.",detail:"Useful to bring: your sales process, team structure, dealer network, and the challenges you want to address."},
  {title:"Explore a relevant demo",copy:"Walk through the Connect solutions that match your requirements. Discuss how sales, dealers, employees, and partners fit into your workflow.",detail:"Useful to ask: which capabilities match your needs, how users access the platform, and what the team recommends exploring first."},
  {title:"Plan connections and setup",copy:"Review your existing tools, required data, user roles, and integration needs with the team before agreeing on the setup.",detail:"Useful to bring: the business systems you use, the information you want to connect, and who will help coordinate the rollout."},
  {title:"Agree on your rollout",copy:"Discuss onboarding, team training, support, pricing, and the proposed schedule. Confirm the scope and next steps directly with Probiz Connect.",detail:"Useful to confirm: responsibilities, the agreed capabilities, support arrangements, and how your team will review progress."},
];
function GettingStarted(){return <section className="home-story story-onboarding" id="getting-started" aria-labelledby="onboarding-title"><div className="onboarding-intro"><Reveal><span className="home-kicker">From first conversation to next steps</span><h2 id="onboarding-title">A clear beginning.<br/><em>A plan for what’s next.</em></h2><p>Getting started begins with understanding your business. Here’s what to discuss as you explore Probiz Connect with our team.</p><a className="story-primary" href="/book-a-demo">Book your product demo<ArrowUpRight size={18} aria-hidden="true"/></a></Reveal><div className="onboarding-prep"><span className="home-kicker">Make the most of your demo</span><p>Bring your business goals, current tools, and the questions your team wants answered.</p><a className="story-link" href="/contact">Talk to our team<ArrowUpRight size={16} aria-hidden="true"/></a></div></div><div className="onboarding-steps">{onboarding.map((step,index)=><Reveal key={step.title} delay={index*.06}><article className="onboarding-step"><span className="onboarding-number">0{index+1}</span><div><h3>{step.title}</h3><p>{step.copy}</p><details><summary>What to prepare<span aria-hidden="true">+</span></summary><p>{step.detail}</p></details></div></article></Reveal>)}</div></section>;}
for(const [id,Component] of [["home-workday-root",Workday],["home-role-guide-root",RoleGuide],["home-onboarding-root",GettingStarted]] as const){const host=document.getElementById(id);if(host)createRoot(host).render(<Component/>);}
