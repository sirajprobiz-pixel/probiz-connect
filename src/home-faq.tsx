import { createRoot } from "react-dom/client";
import { LiquidAccordion } from "./components/ui/liquid-glass-accordion";
import "./home-faq.css";
const items = [
  {
    "question": "How does Sales Connect integrate with existing systems?",
    "answer": "Sales Connect integrates with popular CRM, ERP, and accounting systems through a comprehensive API, with real-time data synchronisation and dedicated integration support."
  },
  {
    "question": "How does Dealer Connect help manage distributor networks?",
    "answer": "Dealer Connect centralises order processing, inventory tracking, performance monitoring, and communication so you can oversee your dealer network from one dashboard."
  },
  {
    "question": "Is there mobile support for field sales teams?",
    "answer": "Employee Connect provides mobile tools for customer management, order processing, inventory access, route optimisation, and real-time communication."
  },
  {
    "question": "What loyalty programs are available for partners?",
    "answer": "Partner Connect offers loyalty programs and reward mechanisms, including performance-based incentives, recognition systems, and benefits that strengthen partner engagement."
  }
];
const host = document.getElementById("home-faq-root");
if (host) createRoot(host).render(<LiquidAccordion items={items} defaultOpen={0} sound={false} />);
