import { useRef, type ReactNode } from "react";
import { ArrowDown, ArrowUpRight, BarChart3, Boxes, Users, Gift, Plug, Layers } from "lucide-react";
import { Link } from "react-router-dom";
import SyntraHero from "../components/ui/syntra-hero";
import { WhySolutionCard } from "./WhySolutionCard";
import { useWhyScroll } from "./use-why-scroll";
import "./why-probiz.css";

const solutions = [
  { name: "Sales Connect", title: "Make every sales decision clearer.", copy: "Bring orders, inventory, and reporting together. See what is selling, where demand is growing, and what your team should do next.", icon: BarChart3, points: ["Order processing & stock visibility", "Sales and territory reporting", "Incentive management"], href: "/features/sales-connect" },
  { name: "Dealer Connect", title: "Keep your network in sync.", copy: "Give dealers and distributors a simpler way to work with your brand, with shared order information and a clearer view of stock and performance.", icon: Boxes, points: ["Dealer & distributor coordination", "Order and inventory tracking", "Network performance insights"], href: "/features/dealer-connect" },
  { name: "Employee Connect", title: "Help your field team move forward.", copy: "Connect the field with the office. Help representatives prepare for visits, access customer information, and capture orders on the move.", icon: Users, points: ["Mobile tools for field sales", "Visit planning & route optimisation", "Team performance visibility"], href: "/features/employee-connect" },
  { name: "Partner Connect", title: "Make strong relationships last.", copy: "Bring loyalty, rewards, and partner engagement into your everyday operations. Recognise contributions and keep your network involved.", icon: Gift, points: ["Loyalty and reward programmes", "Partner engagement workflows", "Performance-led recognition"], href: "/features/partner-connect" },
  { name: "Integrations", title: "Connect the tools you already use.", copy: "Link your sales ecosystem with accounting, CRM, ERP, and communication tools. Build a flow of information that fits the way your business works.", icon: Plug, points: ["25+ integration options", "CRM, ERP & accounting connections", "API-based data synchronisation"], href: "/features/integrations" },
  { name: "Unified platform", title: "Bring the whole picture together.", copy: "Connect sales, dealers, employees, and partners on a shared cloud platform. Choose the capabilities you need today and expand as your business grows.", icon: Layers, points: ["Connected business workflows", "Shared reporting & role-based access", "Scalable cloud SaaS platform"], href: "/platform" },
];
const kpis = [
  ["6", "Connected capabilities", "From sales to integrations."],
  ["25+", "Integration options", "Work with familiar tools."],
  ["360°", "Business visibility", "See how the pieces connect."],
  ["4", "Core business networks", "Sales, dealers, teams, partners."],
];


function ActionLabel({ children }: { children: ReactNode }) {
  return <span className="why-flip-box"><span className="why-flip-face">{children}</span><span className="why-flip-face why-flip-back" aria-hidden="true">{children}</span></span>;
}

export function WhyProbizPage() {
  const root = useRef<HTMLDivElement>(null);
  useWhyScroll(root);
  return <div className="why-probiz-page" ref={root}>
    <section className="why-intro" aria-labelledby="why-title">
      <svg className="why-hero-floor" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><pattern id="why-probiz-floor" width="84" height="48" patternUnits="userSpaceOnUse"><path d="M42 0 84 24 42 48 0 24Z" fill="none" stroke="#aebfd0" strokeWidth=".7" /></pattern></defs><rect width="1200" height="700" fill="url(#why-probiz-floor)" /></svg>
      <div className="why-intro-layout"><div className="why-intro-copy"><span className="why-eyebrow"><span aria-hidden="true" />Why Probiz Connect</span>
      <h1 id="why-title" tabIndex={-1}>Less complexity.<br /><em>More connection.</em></h1>
      <p>One connected platform for the people, partners, and processes behind your growth. Built for CPG Companies. Designed for everyday clarity.</p>
      <div className="why-actions"><Link className="why-button" to="/book-a-demo"><ActionLabel>Book a demo<ArrowUpRight size={17} aria-hidden="true" /></ActionLabel></Link><a className="why-text-link" href="#why-solutions"><ActionLabel>Explore the platform<ArrowDown size={15} aria-hidden="true" /></ActionLabel></a></div>
      <div className="why-kpis">{kpis.map(([value, label, copy]) => <article key={label}>
        <div className="why-kpi-circle"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54" /><circle className="why-kpi-ring" cx="60" cy="60" r="54" pathLength="1" /></svg><strong>{value}</strong></div>
        <h2>{label}</h2><p>{copy}</p>
      </article>)}</div>
      </div><SyntraHero /></div>
    </section>

    <section className="why-solutions" id="why-solutions" aria-labelledby="why-solutions-title">
      <header className="why-section-heading"><div><span className="why-eyebrow">The connected advantage</span><h2 id="why-solutions-title">Everything connects.<br />Your business moves forward.</h2></div><p>Start with what you need.<br />Bring more of your business together as you grow.</p></header>
      <div className="why-solution-grid">{solutions.slice(0, 4).map((solution, index) => <WhySolutionCard key={solution.name} solution={solution} index={index} />)}</div>
      <div className="why-platform-links">{solutions.slice(4).map(({ name, copy, href, icon: Icon }) => <Link key={name} to={href}><Icon size={23} strokeWidth={1.5} aria-hidden="true" /><div><h3>{name}</h3><p>{copy}</p></div><ArrowUpRight size={18} aria-hidden="true" /></Link>)}</div>
    </section>

    <section className="why-measure" aria-labelledby="why-measure-title">
      <header className="why-section-heading"><div><span className="why-eyebrow">Clarity that helps you act</span><h2 id="why-measure-title">Keep the right things in view.</h2></div><p>Discuss the measures that matter to your business.<br />Explore reporting options in your demo.</p></header>
      <div className="why-measure-grid">{[
        ["Sales", "Revenue & order value", "Understand demand across territories."],
        ["Distribution", "Stock & dealer activity", "Follow orders through your network."],
        ["Field teams", "Visits & order capture", "Connect daily activity with progress."],
        ["Partners", "Participation & rewards", "See what keeps your partners engaged."],
      ].map(([label, title, copy]) => <article key={label}><span>{label}</span><h3>{title}</h3><p>{copy}</p></article>)}</div>
    </section>

    <section className="why-start" aria-labelledby="why-start-title"><span className="why-eyebrow">A clear way forward</span><div className="why-start-layout"><h2 id="why-start-title">Built around<br />your business.</h2><ol>{[
      ["Understand your workflows", "We start with your sales process, people, network, and existing tools."],
      ["Find the right fit", "Review the capabilities, connections, and reporting that suit your needs."],
      ["Plan your next step", "Agree on scope, onboarding, and training with our team."],
    ].map(([title, copy], i) => <li key={title}><span>0{i + 1}</span><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ol></div></section>

    <section className="why-close" aria-labelledby="why-close-title"><div><span className="why-eyebrow">Let’s connect</span><h2 id="why-close-title">A clearer picture<br />starts with a conversation.</h2></div><div><p>See how Probiz Connect can work for your business.</p><Link className="why-button" to="/book-a-demo"><ActionLabel>Book your demo<ArrowUpRight size={18} aria-hidden="true" /></ActionLabel></Link></div></section>
  </div>;
}
