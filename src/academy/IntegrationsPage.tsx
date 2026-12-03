import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Link } from "react-router-dom";
import { IntegrationFeatureBlock } from "./ProductFeatureBlock";
import { Network, RefreshCw, ShieldCheck, Workflow, Users, Plug, Search } from "lucide-react";
import { LiquidAccordion } from "../components/ui/liquid-glass-accordion";
import OrbitingCirclesGlobe from "../components/ui/orbiting-circles-02";
import { integrationLogos } from "../integration-logos";
import "./integrations-page.css";

const highlights=[
  {value:"25+",label:"Integrations",copy:"Connect your existing business tools.",icon:Plug},
  {value:"API",label:"Connectivity",copy:"Discuss connections for your workflows.",icon:Network},
  {value:"Live",label:"Data synchronisation",copy:"Keep connected business information current.",icon:RefreshCw},
  {value:"Roles",label:"Access control",copy:"Organise access around user responsibilities.",icon:ShieldCheck},
  {value:"Orders",label:"Connected workflows",copy:"Bring sales and distribution activity together.",icon:Workflow},
  {value:"Teams",label:"Shared information",copy:"Help people coordinate across your network.",icon:Users},
];
const details=[
  {category:"Business systems",copy:"Bring accounting and business operations into your integration discussion."},
  {category:"Business systems",copy:"Connect the Zoho tools your team uses with relevant business workflows."},
  {category:"Business systems",copy:"Discuss how your enterprise system fits your sales and distribution setup."},
  {category:"Business systems",copy:"Explore the accounting information your team needs to connect."},
  {category:"Customer operations",copy:"Coordinate customer-facing tools with your wider business processes."},
  {category:"Payments",copy:"Discuss payment-related workflows and information with our team."},
  {category:"Commerce",copy:"Explore how marketplace activity fits into your sales process."},
  {category:"Communication",copy:"Keep communication part of your connected business ecosystem."},
];
const categories=["All","Business systems","Customer operations","Payments","Commerce","Communication"];
export function IntegrationsPage(){
  const [category,setCategory]=useState("All");
  const [query,setQuery]=useState("");
  const [visible,setVisible]=useState(false);
  const [count,setCount]=useState(25);
  const kpis=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    const element=kpis.current;if(!element)return;
    let frame=0;
    const reduced=matchMedia("(prefers-reduced-motion: reduce)");
    const observer=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting)return;
      setVisible(true);observer.disconnect();
      if(reduced.matches)return;
      let start=0;
      const tick=(now:number)=>{if(!start)start=now;const p=Math.min(1,(now-start)/850);setCount(Math.round(25*(1-(1-p)**3)));if(p<1&&!document.hidden&&!reduced.matches)frame=requestAnimationFrame(tick);else setCount(25);};
      frame=requestAnimationFrame(tick);
    },{threshold:.15});observer.observe(element);return()=>{observer.disconnect();cancelAnimationFrame(frame);};
  },[]);
  const filtered=integrationLogos.map((logo,i)=>({...logo,...details[i]})).filter(logo=>(category==="All"||logo.category===category)&&`${logo.name} ${logo.category}`.toLowerCase().includes(query.trim().toLowerCase()));
  return <div className="integrations-page">
    <section className="integrations-hero" aria-labelledby="integrations-title"><div className="integrations-hero-top"><div className="integrations-hero-copy"><span className="ac-kicker">Integrations &amp; user management</span><h1 id="integrations-title" tabIndex={-1}>Your tools.<br/>One connected business.</h1><p>Connect your business ecosystem with over 25 integrations, secure access, and real-time data synchronisation. Bring sales, distribution, and communication closer together.</p><Link className="integrations-button" to="/book-a-demo?interest=integrations">Explore your integration setup</Link></div><OrbitingCirclesGlobe/></div>
    <div ref={kpis} className={`integration-highlights${visible?" is-visible":""}`} aria-label="Integration capability highlights">{highlights.map(({value,label,copy,icon:Icon},i)=><article key={label} style={{"--delay":`${i*75}ms`} as CSSProperties}><Icon size={23} strokeWidth={1.6} aria-hidden="true"/><strong>{i===0?<><span aria-hidden="true">{count}+</span><span className="integration-sr">25+</span></>:value}</strong><h2>{label}</h2><p>{copy}</p></article>)}</div></section>
    <IntegrationFeatureBlock />
    <section className="ac-section integration-directory" aria-labelledby="integration-directory-title"><div className="integration-section-heading"><div><span className="ac-kicker">Explore the ecosystem</span><h2 id="integration-directory-title">Built to work with<br/>the tools you know.</h2></div><p>Explore familiar platforms in our integration ecosystem. Talk to our team about the data, configuration, and workflows your business needs.</p></div><div className="integration-directory-tools"><div className="integration-filters" role="group" aria-label="Filter integrations by category">{categories.map(item=><button type="button" key={item} aria-pressed={category===item} onClick={()=>setCategory(item)}>{item}</button>)}</div><label className="integration-search"><Search size={18} aria-hidden="true"/><span className="integration-sr">Search integrations</span><input type="search" placeholder="Search integrations" value={query} onChange={event=>setQuery(event.target.value)}/></label></div><p className="integration-result-count" role="status">{filtered.length} {filtered.length===1?"platform":"platforms"} shown</p><div className="integration-logo-grid">{filtered.map(logo=><article key={logo.name}><div className="integration-logo-art"><svg viewBox={logo.bounds.join(" ")} width={Math.min(160,38*logo.bounds[2]/logo.bounds[3])} height="44" role="img" aria-label={logo.name}><image href={logo.logo} width={logo.source[0]} height={logo.source[1]}/></svg></div><span>{logo.category}</span><h3>{logo.name}</h3><p>{logo.copy}</p><Link to={`/contact?interest=${encodeURIComponent(logo.name+" integration")}`}>Discuss this integration</Link></article>)}</div>{!filtered.length&&<div className="integration-empty"><h3>No matching platforms</h3><p>Try another search or category, or ask our team about your tools.</p><button type="button" onClick={()=>{setQuery("");setCategory("All");}}>Show all platforms</button></div>}</section>

    <section className="ac-section integration-setup"><span className="ac-kicker">A practical path to connection</span><h2>Start with your workflow.<br/>Build a clear integration plan.</h2><div>{[{title:"Review your systems",copy:"Share the tools you use today, the people who need access, and the information your team currently moves between systems."},{title:"Map your requirements",copy:"Discuss the records, workflows, user roles, and reporting needs that matter to your sales and distribution operations."},{title:"Agree on the setup",copy:"Confirm integration availability, configuration, testing, onboarding responsibilities, and support with the Probiz Connect team."}].map(step=><article key={step.title}><h3>{step.title}</h3><p>{step.copy}</p></article>)}</div></section>
    <section className="ac-section integration-faq"><span className="ac-kicker">Before you connect</span><h2>Integration questions, answered.</h2><LiquidAccordion items={[["Can I connect the tools my business already uses?","Probiz Connect offers over 25 integrations. Share your platform names and required workflows so our team can confirm the relevant connection and setup."],["What should I bring to an integration demo?","Bring your current system names, the records you want to connect, your team roles, and an example of how an order moves through your business."],["How do user permissions fit into the setup?","Review sales force, dealer, and distributor profiles with the team. Discuss which people need access to which workflows and information."],["What if my tool is not listed here?","Contact our team with your platform details and requirements. We can discuss API capabilities, integration options, and the scope of the work needed."]].map(([question, answer]) => ({ question, answer }))} defaultOpen={null} sound={false} /></section>
    <section className="ac-section integration-cta"><div><span className="ac-kicker">Bring your business together</span><h2>Let’s map your<br/>connected ecosystem.</h2><p>Tell us about your systems, team, and distribution network. Start with a demo focused on your integration requirements.</p></div><Link className="integrations-button" to="/book-a-demo?interest=integrations">Book an integration demo</Link></section>
  </div>;
}
