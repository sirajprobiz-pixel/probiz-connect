import { Link } from "react-router-dom";
import { HeroKpis, type HeroMetric } from "./HeroKpis";
import "./capabilities-hero.css";

const metrics:HeroMetric[] = [
  {value:3,label:"Capability areas",copy:"User management, integrations, and workflow automation."},
  {value:25,suffix:"+",label:"Integrations",copy:"Connect the business tools your team already uses."},
  {value:4,label:"Connect solutions",copy:"Sales, dealers, employees, and partners working together."},
  {value:1,label:"Cloud platform",copy:"Bring business information into a shared view."},
  {value:"Roles",label:"User management",copy:"Align access with your team's responsibilities."},
  {value:"Sync",label:"Data connectivity",copy:"Explore data synchronisation and API requirements."},
];
export function CapabilitiesHero(){
  return <section className="ac-hero capabilities-hero" aria-labelledby="capabilities-hero-title"><div className="capabilities-hero-intro"><span className="ac-kicker">Platform capabilities</span><h1 id="capabilities-hero-title" tabIndex={-1}>The tools behind<br/>{" "}<em>a better-connected business.</em></h1><p>Bring your people, systems, and everyday workflows together. Explore capabilities that help you manage access, connect existing tools, and turn business activity into useful insights.</p><div className="capabilities-hero-actions"><a href="#platform-capabilities">Explore the capabilities</a><Link to="/book-a-demo?interest=Platform%20capabilities">Plan a product demo</Link></div></div><HeroKpis tag="Platform capabilities" title="Your connected business, at a glance" metrics={metrics}/></section>;
}
