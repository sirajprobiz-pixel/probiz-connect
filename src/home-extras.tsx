import { createRoot } from "react-dom/client";
import { ArrowUpRight, MoveUpRight } from "lucide-react";
import { Reveal } from "./components/Reveal";
import { events } from "./academy/data";
import thinkingMascot from "./assets/mascot1.png";
import dashboardMascot from "./assets/mascot2.png";
import userManagement from "./assets/side1.png";
import integrations from "./assets/home.png";
import automation from "./assets/about.jpg";
import "./home-extras.css";

const capabilityImages = [userManagement, integrations, automation];

function HomeExtras() {
  return <>
    <Reveal as="section" className="home-clublife">
      <div className="home-extras-heading home-capabilities-heading"><div><span className="home-kicker">Platform capabilities</span><h2>Connected teams.<br /><em>Smarter operations.</em></h2></div><div className="home-capabilities-companion"><img src={dashboardMascot} alt="Probiz fox mascot presenting connected business dashboards" loading="lazy" decoding="async" width="2048" height="2048" /><a className="home-extras-link" href="/capabilities">Explore integrations <ArrowUpRight size={19} /></a></div></div>
      <div className="club-life-grid">{events.map((event, i) => <Reveal key={event.title} delay={i * .1}><a className="club-life-card" href="/capabilities"><div className="club-life-image"><img src={capabilityImages[i]} alt={event.title} loading="lazy" /><span className="club-life-arrow"><MoveUpRight size={22} /></span></div><span className="home-kicker">{event.tag}</span><h3>{event.title}</h3><p>{event.description}</p></a></Reveal>)}</div>
      <div className="home-mascot-help">
        <div className="home-mascot-help-portrait"><img src={thinkingMascot} alt="Probiz fox mascot thinking about your next business move" loading="lazy" decoding="async" width="1731" height="2400" /></div>
        <div className="home-mascot-help-copy"><span className="home-kicker">Let’s figure it out together</span><h3>Big ambitions.<br /><em>Where do you start?</em></h3><p>Find the right fit for your sales team, dealer network, and partners. We’ll show you how it all connects.</p><a className="home-mascot-demo" href="/book-a-demo">Let’s explore your business <ArrowUpRight size={18} aria-hidden="true" /></a></div>
      </div>
    </Reveal>
  </>;
}
const container = document.getElementById("academy-home-extras-root");
if (container) createRoot(container).render(<HomeExtras />);
