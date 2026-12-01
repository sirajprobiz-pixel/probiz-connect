import React from "react";
import { createRoot } from "react-dom/client";
import GlassFolder from "./components/ui/glass-folder-cards";
import InkOrbitFeatures from "./components/ui/ink-orbit-features";
import salesPreview from "./assets/sales1.png";
import ecosystemPreview from "./assets/home.png";
import partnerPreview from "./assets/partner1.webp";
import platformPreview from "./assets/about.jpg";
import "./academy-sections.css";

function AcademyResources() {
  const gridRef = React.useRef<HTMLDivElement>(null);
  const [folderWidth, setFolderWidth] = React.useState(280);
  React.useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const observer = new ResizeObserver(() => {
      setFolderWidth(Math.min(300, grid.clientWidth));
    });
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);
  return (
    <section className="academy-resources" aria-labelledby="resources-title">
      <div className="eyebrow dark"><span className="eyebrow-dot" />Built for scale</div>
      <div className="resource-heading">
        <h2 id="resources-title">Digitise. Automate.<br />Optimise.</h2>
        <p>Explore solutions to streamline your sales, manage your distribution network, and strengthen partner engagement.</p>
      </div>
      <div className="resource-folders" ref={gridRef}>
        <GlassFolder label="Our solutions" image={salesPreview} seed={3} width={folderWidth} action="none" files={[
          { name: "Sales Connect", meta: "Sales & distribution", href: "/features/sales-connect", image: salesPreview },
          { name: "Employee Connect", meta: "Empower your sales team", href: "/features/employee-connect" },
        ]} />
        <GlassFolder label="Your ecosystem" image={ecosystemPreview} width={folderWidth} action="none" appearDelay={120} files={[
          { name: "Partner Connect", meta: "Loyalty & rewards", href: "/features/partner-connect", image: partnerPreview },
          { name: "Integrations", meta: "25+ integrations", href: "/features/integrations" },
        ]} />
        <GlassFolder label="Get started" image={platformPreview} width={folderWidth} action="none" appearDelay={240} files={[
          { name: "Book a Demo", meta: "See Probiz Connect in action", href: "/book-a-demo", image: platformPreview },
          { name: "Contact our team", meta: "Get in Touch", href: "/contact" },
        ]} />
      </div>
      <p className="resource-hint">Hover to explore · Click or press Enter to open</p>
    </section>
  );
}

const resources = document.getElementById("academy-resources-root");
if (resources) createRoot(resources).render(<AcademyResources />);
const features = document.getElementById("academy-features-root");
if (features) createRoot(features).render(
  <InkOrbitFeatures theme="light" brand="Probiz Connect" tag="Why Probiz Connect" title={"Cutting-edge technology.\n*Built for scale.*"}
    collaboration={{ title: "Seamless communication", description: "Connect sales teams, dealers, distributors, and partners through integrated messaging and real-time updates." }}
    reports={{ title: "Powerful analytics & reporting", description: "Gain valuable insights into sales trends and revenue with robust reporting tools." }}
    integrations={{ title: "Over 25+ integrations", description: "Connect Probiz Connect seamlessly with the platforms your business already uses.", tools: ["Tally", "Zoho", "SAP", "Razorpay", "WhatsApp"] }}
    insights={{ title: "Make data-driven decisions", description: "Optimise performance with sales analytics and revenue insights. This chart uses illustrative data.", values: [24, 30, 28, 41, 48, 55, 62, 69], forecastFrom: 6 }}
  />
);
