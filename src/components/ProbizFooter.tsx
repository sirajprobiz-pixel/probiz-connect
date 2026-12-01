import PushpinTearFooter from "./ui/pushpin-tear-footer";
import brandLogo from "../assets/bgless1.png";
import "./probiz-footer.css";

/** Shared by the static homepage and every React route. */
export function ProbizFooter() {
  return <PushpinTearFooter
    className="probiz-footer"
    brand="Probiz Connect"
    name="Digitise. Automate. Optimise."
    logoHref="/"
    logo={<img src={brandLogo} width={56} height={56} alt="Probiz Connect" />}
    sheet="#2563c9"
    paper="#f4f7fc"
    paperInk="#0f2f63"
    fontSans='"Onest", system-ui, sans-serif'
    height="clamp(800px, 95svh, 1000px)"
    email="info@dealerconnect.in"
    newsletter={null}
    status={{ label: "Ready to get started?", href: "/book-a-demo" }}
    mark="AI-powered eB2B platform"
    timeZone="Asia/Kolkata"
    timeLabel="IST"
    socials={[]}
    columns={[
      { title: "Solutions & platform", links: [
        { label: "Sales Connect", href: "/features/sales-connect" },
        { label: "Dealer Connect", href: "/features/dealer-connect" },
        { label: "Employee Connect", href: "/features/employee-connect" },
        { label: "Partner Connect", href: "/features/partner-connect" },
        { label: "Integrations", href: "/features/integrations" },
        { label: "Platform", href: "/platform" },
        { label: "Capabilities", href: "/capabilities" },
      ], cta: { label: "Book a demo", href: "/book-a-demo" } },
      { title: "Company", links: [
        { label: "About", href: "/about" },
        { label: "Why Probiz Connect", href: "/why-probiz" },
        { label: "Our Team", href: "/team" },
        { label: "Brochure", href: "/brochure" },
        { label: "Blogs", href: "https://blogsbyprobiz.vercel.app/probiz-connect/blogs" },
        { label: "Contact", href: "/contact" },
      ], cta: { label: "Let’s talk", href: "tel:+919916199499" } },
    ]}
    sideLinks={[
      { icon: "shield", label: "Privacy", href: "/privacy" },
      { icon: "doc", label: "Terms", href: "/terms" },
    ]}
    chat={{ label: "Contact us", href: "/contact" }}
    copyright={`© ${new Date().getFullYear()} Probiz Connect`}
    credit="Bengaluru · Chennai · Coimbatore"
    handle={{ label: "+91 99161 99499", href: "tel:+919916199499" }}
  />;
}
