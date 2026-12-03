import { createRoot } from "react-dom/client";
import { ServicesStack, type Service } from "./components/ui/services-stack";
import sales from "./assets/sales1.png";
import dealer from "./assets/blog1.jpeg";
import employee from "./assets/emp.png";
import partner from "./assets/partner1.webp";
import "./home-services.css";

const services: Service[] = [
  { id:"sales", title:"Sales Connect", subtitle:"Sales & Distribution Management", text:"Streamline operations and increase revenue through real-time order processing, inventory tracking, and performance analytics.", capabilities:["Real-time order processing","Inventory tracking","Performance analytics","Incentive management"], image:sales, alt:"Business-to-business sales and customer relationships", href:"/features/sales-connect" },
  { id:"dealer", title:"Dealer Connect", subtitle:"Dealer & Distributor Management", text:"Manage dealers, distributors, and stockists on a centralised platform with live inventory visibility and sales analytics.", capabilities:["Order management","Live inventory visibility","Dealer performance","Centralised communication"], image:dealer, alt:"Distribution representative coordinating deliveries", href:"/features/dealer-connect" },
  { id:"employee", title:"Employee Connect", subtitle:"Field Sales Empowerment", text:"Equip your sales force with intelligent route planning, mobile customer access, and real-time performance tracking.", capabilities:["Route planning","Mobile customer access","Attendance tracking","Team performance"], image:employee, alt:"Field representative planning customer visits", href:"/features/employee-connect" },
  { id:"partner", title:"Partner Connect", subtitle:"Loyalty & Partner Engagement", text:"Build stronger partnerships with a dedicated portal, loyalty programs, rewards, and performance insights.", capabilities:["Partner portal","Loyalty programs","Rewards & incentives","Performance insights"], image:partner, alt:"Partners building a connected customer ecosystem", href:"/features/partner-connect" },
];
function HomeServices() {
  return <div className="home-services" id="connected-platform"><header className="home-services-intro"><div><span>360° Visibility & control</span><h2>AI-powered Sales &amp;<br/>Distribution Platform</h2></div><div><h3>Carefully crafted for SMEs in India</h3><p>A SaaS solution for consumer goods brands to digitise, automate, and optimise B2B sales with retailers, distributors, and sales teams.</p><a href="/solutions">Find your solution</a></div></header><ServicesStack services={services} eyebrow="Built around your business" /></div>;
}
const host=document.getElementById("home-services-root");
if(host) createRoot(host).render(<HomeServices/>);
