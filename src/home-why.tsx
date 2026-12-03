import { createRoot } from "react-dom/client";
import { BarChart3, Network, Route, Gift } from "lucide-react";
import { CardDeal, type DealCard } from "./components/ui/card-deal";
import "./home-why.css";

const benefits = [
  { title: "Analytics & Reporting", copy: "Use sales and revenue insights to see what needs attention and guide your next business decision.", icon: BarChart3 },
  { title: "Dealer Network Management", copy: "Bring orders, stock availability, and dealer activity into one shared view for easier coordination.", icon: Network },
  { title: "Field Sales Empowerment", copy: "Help representatives prepare for every visit with customer information, planned routes, and daily activity tracking.", icon: Route },
  { title: "Loyalty & Partner Engagement", copy: "Keep partners engaged with promotions, incentive schemes, and rewards that strengthen your channel relationships.", icon: Gift },
];
const cards: DealCard[] = benefits.map(({ title, copy, icon: Icon }) => ({
  label: `${title}. ${copy}`,
  content: <div className="why-deal-face"><Icon className="why-deal-icon" strokeWidth={1.5} /><h3>{title}</h3><p>{copy}</p></div>,
}));

function WhyProbiz() {
  return <div className="home-why-deal" id="testimonials" aria-label="Why Probiz Connect">
    <CardDeal cards={cards} columns={2} aspect={0.55} length={3.2} tint="#145bda" curl={100} headroom={0.1} footroom={0.1}>
      <div className="why-deal-backdrop" aria-hidden="true" />
      <div className="why-deal-heading" style={{ opacity: "clamp(0, 1 - (var(--p) - 0.01) * 11, 1)", translate: "0 calc(clamp(0, var(--p) - 0.01, 0.1) * -60svh)" }}>
        <span>Why Probiz Connect</span><h2>Less follow-up.<br /><em>More clarity.</em></h2><p>Four ways to keep your business connected.</p><small>Scroll to explore</small>
      </div>
    </CardDeal>
    <section className="why-deal-static" aria-labelledby="why-static-title"><span>Why Probiz Connect</span><h2 id="why-static-title">Less follow-up. More clarity.</h2><div>{benefits.map(({title,copy,icon:Icon})=><article key={title}><Icon aria-hidden="true"/><h3>{title}</h3><p>{copy}</p></article>)}</div></section>
  </div>;
}
const host = document.getElementById("home-why-root");
if (host) createRoot(host).render(<WhyProbiz />);
