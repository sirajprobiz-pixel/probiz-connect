import { createRoot } from "react-dom/client";
import { Marquee } from "./components/ui/marquee";
import "./trusted-companies.css";

import { integrationLogos as companies } from "./integration-logos";

function TrustedCompanies() {
  return <section className="trusted-companies" aria-labelledby="trusted-companies-title">
    <div className="trusted-companies-heading"><h2 id="trusted-companies-title">Integrations. Works with your favourite tools.</h2></div>
    <Marquee speed={34} onHover="pause" gap={64} fade={48} className="trusted-companies-marquee">
      {companies.map(({ name, logo, source, bounds }) => <span className="trusted-company" key={name}><svg className="trusted-company-logo" viewBox={bounds.join(" ")} width={36 * bounds[2] / bounds[3]} height="36" role="img" aria-label={name} focusable="false"><image href={logo} width={source[0]} height={source[1]} /></svg></span>)}
    </Marquee>
  </section>;
}
const container = document.getElementById("trusted-companies-root");
if (container) createRoot(container).render(<TrustedCompanies />);
