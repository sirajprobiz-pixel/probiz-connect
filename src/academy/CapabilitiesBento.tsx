import { BentoFeatures } from "../components/ui/animated-bento-features";
import brand from "../assets/bgless1.png";
export function CapabilitiesBento(){
  return <div className="capabilities-bento" id="platform-capabilities"><BentoFeatures heading={<>Platform capabilities.<br/>Built for business growth.</>} accent="#2461c6" fontFamily="inherit" logo={<img src={brand} alt="" width="44" height="44" style={{width:"52%",height:"52%",objectFit:"contain"}}/>} liveLabel="Reporting preview" actionLabel="Review workflow" flowLabels={["Orders","Dealers","Teams","Rewards","Stock"]} features={{
    connect:{title:"Connect your business tools",description:"Bring familiar platforms into your ecosystem through over 25 integrations and API capabilities."},
    performance:{title:"Turn activity into insight",description:"Review sales trends, revenue, and performance reports to guide your next business decision."},
    action:{title:"Simplify everyday workflows",description:"Coordinate repeatable sales and distribution processes so your team can focus on the next task."},
    assets:{title:"Manage the people in your network",description:"Organise sales force and dealer profiles, user roles, and access around your business responsibilities."},
    flow:{title:"Keep your operations connected",description:"Bring orders, inventory, teams, and partner activity together through shared information and data synchronisation."},
  }}/><p className="capabilities-bento-note">Animated illustrations show platform capabilities, not live business data.</p></div>;
}
