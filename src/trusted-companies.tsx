import { useState } from "react";
import { createRoot } from "react-dom/client";
import { Pause, Play } from "lucide-react";
import { Marquee } from "./components/ui/marquee";
import "./trusted-companies.css";

import tally from "./assets/tally.png";
import zoho from "./assets/zoho.png";
import sap from "./assets/sap.svg";
import quickbooks from "./assets/quickbook.svg";
import freshworks from "./assets/freshworks.svg";
import razorpay from "./assets/razorpay.svg";
import indiamart from "./assets/indiamart.png";
import whatsapp from "./assets/whatsapp.svg";

// Bounds describe the visible artwork, excluding padding in the source files.
// Render every mark at the same visible height without stretching its proportions.
const companies = [
  { name: "Tally", logo: tally, source: [2484, 1142], bounds: [205, 158, 2071, 827] },
  { name: "Zoho", logo: zoho, source: [2500, 1194], bounds: [167, 140, 2172, 935] },
  { name: "SAP", logo: sap, source: [743.36707, 368.43945], bounds: [0, 0, 743.36707, 368.43945] },
  { name: "QuickBooks", logo: quickbooks, source: [269.65, 69], bounds: [0, 0, 269.65, 69] },
  { name: "Freshworks", logo: freshworks, source: [652, 652], bounds: [20, 260, 612, 124] },
  { name: "Razorpay", logo: razorpay, source: [1896, 401], bounds: [0, 0, 1896, 401] },
  { name: "IndiaMART", logo: indiamart, source: [2000, 1284], bounds: [0, 0, 2000, 1284] },
  { name: "WhatsApp", logo: whatsapp, source: [175.216, 175.552], bounds: [0, 0, 175.216, 175.552] },
];
function TrustedCompanies() {
  const [paused, setPaused] = useState(false);
  return <section className="trusted-companies" aria-labelledby="trusted-companies-title">
    <div className="trusted-companies-heading"><h2 id="trusted-companies-title">Integrations. Works with your favourite tools.</h2><button type="button" className="trusted-companies-toggle" aria-label={paused ? "Resume company logo animation" : "Pause company logo animation"} aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}<span>{paused ? "Play" : "Pause"}</span></button></div>
    <Marquee speed={paused ? 0 : 34} onHover="pause" gap={64} fade={48} className="trusted-companies-marquee">
      {companies.map(({ name, logo, source, bounds }) => <span className="trusted-company" key={name}><svg className="trusted-company-logo" viewBox={bounds.join(" ")} width={36 * bounds[2] / bounds[3]} height="36" role="img" aria-label={name} focusable="false"><image href={logo} width={source[0]} height={source[1]} /></svg></span>)}
    </Marquee>
  </section>;
}
const container = document.getElementById("trusted-companies-root");
if (container) createRoot(container).render(<TrustedCompanies />);
