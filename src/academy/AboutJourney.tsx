import { Link } from "react-router-dom";
import Timeline, { type JourneyItem } from "../components/ui/timeline";
import businessNetwork from "../assets/hero.png";

const connections:JourneyItem[]=[
  {id:"business",label:"01 / Your business",title:"Start with what matters.",content:"Understand your sales process, team structure, and distribution needs. Match the platform to the connections your business depends on."},
  {id:"sales",label:"02 / Sales Connect",title:"Bring orders into focus.",content:"Connect order processing, inventory tracking, and sales performance so your team can follow activity and plan its next move."},
  {id:"dealers",label:"03 / Dealer Connect",title:"Connect the wider network.",content:"Bring dealers, distributors, and stockists together around orders, stock visibility, and network performance."},
  {id:"employees",label:"04 / Employee Connect",title:"Equip the people in the field.",content:"Support customer visits with route planning, mobile customer information, and performance tracking for representatives and managers."},
  {id:"partners",label:"05 / Partner Connect",title:"Build lasting participation.",content:"Engage partners through loyalty programs, rewards, and campaigns that keep your market-facing network connected to the business."},
  {id:"integrations",label:"06 / Your ecosystem",title:"Make your tools work together.",content:"Discuss connections to your existing accounting, business, and communication tools, including Tally, Zoho, SAP, and WhatsApp."},
  {id:"insights",label:"07 / The connected picture",title:"Turn activity into direction.",content:"Review sales trends, team performance, and partner activity. Use a clearer view of your operations to decide where to focus next."},
];
export function AboutJourney(){return <>
  <a className="ac-journey-skip" href="#probiz-journey-next">Skip the business journey ↓</a>
  <Timeline title="How Probiz Connect brings it all together." periodLabel="One platform · Every business connection" description="Explore the connections behind our eB2B platform, from understanding your business to coordinating teams, networks, and everyday decisions." items={connections} imageUrl={businessNetwork} imageAlt="Connected warehouse, deliveries, and mobile business operations" activeColor="#2563c9" duration={1.2}/>
  <div className="ac-journey-next" id="probiz-journey-next"><p>Your starting point can be one workflow or a wider business need. Explore the Connect solutions with our team.</p><Link className="ac-button" to="/book-a-demo">See it in a demo ↗</Link></div>
</>;}
