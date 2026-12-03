import { Link } from "react-router-dom";
import { Check, ClipboardList, Network, BarChart3 } from "lucide-react";
import type { SolutionContent } from "./solution-content";
import "./solution-details.css";

const workflowIcons = [ClipboardList, Network, BarChart3];
export function SolutionDetails({ slug, name, content }: {slug:string; name:string; content:SolutionContent}) {
  return <>
    <section className="ac-section solution-workflows" aria-labelledby={`${slug}-workflows`}><span className="ac-kicker">{name} in practice</span><h2 id={`${slug}-workflows`}>{content.workflowTitle}</h2><div className="solution-workflow-grid">{content.workflows.map((workflow,index)=>{const Icon=workflowIcons[index];return <article key={workflow.title}><Icon size={28} strokeWidth={1.5} aria-hidden="true"/><h3>{workflow.title}</h3><p>{workflow.copy}</p></article>;})}</div></section>
    <section className="ac-section solution-reporting" aria-labelledby={`${slug}-reporting`}><div><span className="ac-kicker">From activity to insight</span><h2 id={`${slug}-reporting`}>{content.reportingTitle}</h2><p>{content.reportingCopy}</p></div><div className="solution-report-list"><h3>What to review with your team</h3><ul>{content.reports.map(report=><li key={report}><Check size={18} aria-hidden="true"/>{report}</li>)}</ul></div></section>
    <section className="ac-section solution-demo" aria-labelledby={`${slug}-demo`}><div><span className="ac-kicker">Plan your next step</span><h2 id={`${slug}-demo`}>Explore {name} with your team.</h2><p>{content.demoCopy}</p></div><Link className="ac-button" to={`/book-a-demo?program=${slug}`}>Book your product demo</Link></section>
  </>;
}
