import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";
import { CalendarDays, Check, Layers, Package, ShoppingBag, Users, Activity, Play, Sparkles } from "lucide-react";
import "./demo-hero.css";
import { useAnimationActivity } from "../hooks/use-animation-activity";

const views = [
  { name: "Sales", title: "Sales Connect", subtitle: "See every order. Find your next opportunity.", metric: "Orders processed", value: 128, suffix: "", second: "Sales territories", secondValue: "08", chart: "Order activity", bars: [32,49,40,67,54,78,69,88,76,96], label: "Order visibility", detail: "Track orders, stock, and sales performance.", icon: ShoppingBag },
  { name: "Dealers", title: "Dealer Connect", subtitle: "Your distribution network. Working in sync.", metric: "Active dealers", value: 64, suffix: "", second: "Pending orders", secondValue: "12", chart: "Dealer activity", bars: [45,31,57,48,72,61,81,70,89,94], label: "Network visibility", detail: "Bring dealer orders and inventory into focus.", icon: Package },
  { name: "Field teams", title: "Employee Connect", subtitle: "Bring your field operations into the picture.", metric: "Visits completed", value: 86, suffix: "", second: "Field executives", secondValue: "24", chart: "Visit activity", bars: [23,41,34,58,47,68,59,83,74,91], label: "Field visibility", detail: "Explore attendance, routes, and field reporting.", icon: Users },
  { name: "Partners", title: "Partner Connect", subtitle: "Stronger relationships. Connected growth.", metric: "Engaged partners", value: 72, suffix: "", second: "Reward campaigns", secondValue: "06", chart: "Partner activity", bars: [29,45,38,62,54,73,66,86,79,96], label: "Partner engagement", detail: "Explore loyalty programs, incentives, and rewards.", icon: Layers },
];
function DemoNumber({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const [count, setCount] = useState(value);
  useEffect(() => {
    if (!visible || reduced) { setCount(value); return; }
    const controls = animate(0, value, { duration: 1.1, ease: "easeOut", onUpdate: current => setCount(Math.round(current)) });
    return () => controls.stop();
  }, [value, visible, reduced]);
  return <span ref={ref}>{count}</span>;
}
export function DemoHero() {
  const sceneRef = useRef<HTMLElement>(null);
  const sceneActive = useAnimationActivity(sceneRef);
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const view = views[active];
  const Icon = view.icon;
  const enter = { initial: reduced ? false as const : { opacity: 0, y: 28 }, animate: { opacity: 1, y: 0 }, transition: { duration: .8, ease: [.22, 1, .36, 1] as const } };
  function goToPlanner() { document.getElementById("demo-planner-title")?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" }); }
  return <section ref={sceneRef} data-motion-active={sceneActive} className="bd-hero" aria-labelledby="bd-title">
    <div className="bd-ambient" aria-hidden="true" />
    <div className="bd-hero-main">
      <motion.div className="bd-copy" {...enter}>
        <span className="bd-eyebrow"><span /> YOUR BUSINESS. CONNECTED.</span>
        <h1 id="bd-title" tabIndex={-1}>See the bigger<br />picture.<br /><em>Then make<br />your next move.</em></h1>
        <p>Sales, dealers, field teams, and partners.<br />Discover what happens when your business<br className="bd-wide-break" /> works together with Probiz Connect.</p>
        <div className="bd-actions"><button type="button" className="bd-primary" onClick={goToPlanner}><CalendarDays size={18} /> Plan your demo</button><span><Check size={14} /> Free. No obligation.</span></div>
        <div className="bd-copy-foot"><span>Digitise.</span><span>Automate.</span><span>Optimise.</span></div>
      </motion.div>
      <motion.div className="bd-showcase" {...enter} transition={{ duration: .9, delay: reduced ? 0 : .15 }}>
        <div className="bd-showcase-caption"><span><Play size={12} fill="currentColor" /> A GLIMPSE OF WHAT’S POSSIBLE</span><span>EXPLORE BELOW</span></div>
        <div className="bd-dashboard">
          <div className="bd-dashboard-top"><span className="bd-product-mark"><Layers size={18} /> Probiz Connect</span><span className="bd-demo-label">DEMO PREVIEW</span></div>
          <div className="bd-tabs" role="tablist" aria-label="Explore Probiz solutions">{views.map((item, index) => <button type="button" key={item.name} id={`bd-tab-${index}`} role="tab" aria-selected={index === active} aria-controls="bd-dashboard-panel" tabIndex={index === active ? 0 : -1} onClick={() => setActive(index)} onKeyDown={event => { const next = event.key === "ArrowRight" ? (active + 1) % views.length : event.key === "ArrowLeft" ? (active + views.length - 1) % views.length : event.key === "Home" ? 0 : event.key === "End" ? views.length - 1 : null; if (next !== null) { event.preventDefault(); setActive(next); document.getElementById(`bd-tab-${next}`)?.focus(); } }}>{index === active && <motion.span className="bd-tab-active" layoutId="bd-tab" transition={{ duration: reduced ? 0 : .25 }} />}<span>{item.name}</span></button>)}</div>
          <div id="bd-dashboard-panel" role="tabpanel" aria-labelledby={`bd-tab-${active}`}>
            <div className="bd-dashboard-heading"><div><h2>{view.title}</h2><p>{view.subtitle}</p></div><span className="bd-product-icon"><Icon size={21} /></span></div>
            <div className="bd-metrics"><div className="bd-metric bd-metric-main"><span>{view.metric}</span><strong><DemoNumber value={view.value} />{view.suffix}</strong><small><Activity size={13} /> A view of your daily operations</small></div><div className="bd-metric"><span>{view.second}</span><strong>{view.secondValue}</strong><small>Connected in one place</small></div></div>
            <div className="bd-chart"><div className="bd-chart-heading"><span>{view.chart}</span><span>Illustrative trend</span></div><div className="bd-bars" aria-hidden="true">{view.bars.map((bar,index)=><motion.div key={`${active}-${index}`} initial={reduced ? false : { scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ duration: reduced ? 0 : .65, delay: reduced ? 0 : index*.045 }} style={{ height: `${bar}%` }}><span /></motion.div>)}</div><div className="bd-chart-axis"><span>START OF PERIOD</span><span>END OF PERIOD</span></div></div>
            <motion.div key={active} className="bd-insight" initial={reduced ? false : { opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }}><Sparkles size={19} /><div><strong>{view.label}</strong><p>{view.detail}</p></div><Check size={17} /></motion.div>
          </div>
          <p className="bd-data-note">Illustrative demo data · Explore your requirements with our team.</p>
        </div>
        <div className="bd-float-card" aria-hidden="true"><span><Check size={15} /></span><div>One connected platform.<small>Built around your business.</small></div></div>
      </motion.div>
    </div>
    <div className="bd-bottom"><span>LESS SILOS. MORE POSSIBILITIES.</span><div><span>Order visibility</span><i /><span>Field productivity</span><i /><span>Partner engagement</span></div></div>
  </section>;
}
