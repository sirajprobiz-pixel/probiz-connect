import { Users, Network, Workflow } from "lucide-react";
import { StepStack, type Step } from "./components/ui/step-stack";
import { events } from "./academy/data";
import "./platform-stack.css";

const icons = [Users, Network, Workflow];
const steps: Step[] = events.map((event, i) => {
  const Icon = icons[i];
  return { label: `${event.title}. ${event.description}`, content: <div className="platform-step-face"><Icon aria-hidden="true"/><span className="platform-step-tag">{event.tag}</span><h3>{event.title}</h3><p>{event.description}</p><div className="platform-step-progress">{events.map((item,j)=><span key={item.title} style={{background:j<=i?"var(--step-accent,#145bda)":"var(--step-track,#dce5f2)"}} />)}</div></div> };
});
export function PlatformStack() {
  return <div className="platform-stack">
    <StepStack steps={steps} marquee="Connected. Automated. In sync." length={3.2} aspect={1.15} tint="#145bda" curl={70} bounce={0.2} marqueeClassName="platform-stack-marquee"><div className="platform-stack-backdrop" aria-hidden="true"/></StepStack>
    <div className="platform-stack-static">{events.map((event,i)=>{const Icon=icons[i];return <article key={event.title}><Icon aria-hidden="true"/><h3>{event.title}</h3><p>{event.description}</p></article>;})}</div>
  </div>;
}
