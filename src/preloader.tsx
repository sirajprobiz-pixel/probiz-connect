import { createRoot } from "react-dom/client";
import { GlassIconReveal } from "./components/ui/liquid-glass-logo-reveal";

import brandLogo from "./assets/bgless1.png";

export function Preloader() {
  return <div className="baseline-preloader">
    <GlassIconReveal logo={brandLogo} originalColors label="Probiz Connect" className="baseline-glass" background="#e9e9eb" logoColor="#10263a" loop={false} speed={1.8} tuning={{ glide: 1.2, present: 1.2 }} />
    <strong>Probiz Connect</strong><p>Digitise. Automate. Optimise.</p>
    <button className="preloader-skip" onClick={() => window.dispatchEvent(new Event("baseline:preloader-skip"))}>Explore Probiz Connect ↗</button>
  </div>;
}
const container = document.getElementById("preloader-root");
if (container && location.pathname === "/") {
  const root = createRoot(container);
  root.render(<Preloader />);
  window.addEventListener("baseline:preloader-dispose", () => root.unmount(), { once: true });
}
