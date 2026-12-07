import { WhyProbizPage } from "./WhyProbizPage";
import brandLogo from "../assets/bgless1.png";
import React, { useEffect, useLayoutEffect, useState } from "react";
import { createPortal, flushSync } from "react-dom";
import { ProbizFooter } from "../components/ProbizFooter";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { asset, coaches, events, faqs, memberships, programs } from "./data";
import "./academy.css";
import { DemoHero } from "./DemoHero";
import { SolutionHero } from "./SolutionHero";
import { IntegrationsPage } from "./IntegrationsPage";
import { SolutionDetails } from "./SolutionDetails";
import { ProductFeatureBlock } from "./ProductFeatureBlock";
import { solutionContent } from "./solution-content";
import { ContactPage } from "./ContactExperience";
import { AboutTeam } from "./AboutTeam";
import { AboutHero } from "./AboutHero";
import { HeroKpis } from "./HeroKpis";
import { LiquidAccordion } from "../components/ui/liquid-glass-accordion";
import { CapabilitiesBento } from "./CapabilitiesBento";
import { CapabilitiesHero } from "./CapabilitiesHero";
import { AboutProgress } from "./AboutProgress";
const AboutJourney = React.lazy(() => import("./AboutJourney").then(module => ({default:module.AboutJourney})));
import { InnerNavbar } from "./InnerNavbar";
import { useEnquiryEmail } from "../hooks/use-enquiry-email";
import type { CalendarNotes } from "../components/ui/tear-off-calendar";
const DemoPlanner = React.lazy(() => import("./DemoPlanner"));

const links = [["Solutions", "/solutions"], ["Employee Connect", "/features/employee-connect"], ["Integrations", "/features/integrations"], ["Partner Connect", "/features/partner-connect"], ["Dealer Connect", "/features/dealer-connect"]];
const titles: Record<string, string> = { programs: "Solutions", solutions: "Solutions", features: "Solutions", coaches: "Employee Connect", facilities: "Integrations", membership: "Platform", platform: "Platform", events: "Capabilities", capabilities: "Capabilities", about: "About", contact: "Contact", "book-a-visit": "Book a Demo", "book-a-demo": "Book a Demo", shop: "Brochure", brochure: "Brochure", careers: "Our Team", team: "Our Team", privacy: "Privacy", terms: "Terms", reviews: "Why Probiz Connect", "why-probiz": "Why Probiz Connect" };
function Brand() { return <Link to="/" className="ac-brand" aria-label="Probiz Connect home"><img src={brandLogo} alt="" width={40} height={40} style={{ objectFit: "contain", flexShrink: 0 }} />Probiz Connect</Link>; }


function Hero({ tag, title, text, image = "ecosystem", compact = false }: { tag: string; title: string; text: string; image?: string; compact?: boolean }) {
  return <section className={`ac-hero${compact ? " ac-hero-compact" : ""}`}><div className="ac-hero-art"><img src={asset(image)} alt={`${tag} illustration`} fetchPriority="high" /></div><div className="ac-hero-shade" /><div className="ac-hero-copy"><span className="ac-kicker">{tag}</span><h1 tabIndex={-1}>{title}</h1><div className="ac-hero-bottom"><p>{text}</p><span className="ac-hero-caption">Digitise. Automate. Optimise.<br />Probiz Connect</span></div></div><HeroKpis tag={tag} title={title} /></section>;
}
function Intro({ label, title, children }: { label: string; title: string; children?: React.ReactNode }) { return <div className="ac-section-intro"><div><span className="ac-kicker">{label}</span><h2>{title}</h2></div>{children && <p>{children}</p>}</div>; }
function FAQs({ items = faqs }: { items?: string[][] }) { return <section className="ac-section ac-soft" id="questions"><Intro label="Before you get started" title="Frequently asked questions." /><LiquidAccordion items={items.map(([question, answer]) => ({ question, answer }))} defaultOpen={null} sound={false} /></section>; }
function Programs() { return <><Hero tag="Our solutions" title="Gain 360° visibility & control." text="An AI-powered eB2B cloud platform for sales and distribution management, carefully crafted for SMEs in India." image="ecosystem" /><section className="ac-section"><Intro label="Sales · Dealers · Employees · Partners" title="Digitise. Automate. Optimise." >Complement your business growth and uncover new opportunities with scalable Probiz Connect solutions.</Intro><div className="ac-program-list">{programs.map((p,i) => <Link className="ac-program-row" key={p.slug} to={`/features/${p.slug}`}><span className="ac-index">0{i+1}</span><img src={asset(p.image)} alt={p.name} loading="lazy" /><div><span className="ac-kicker">{p.tag}</span><h3>{p.name}</h3><p>{p.description}</p></div><span className="ac-round-arrow" aria-hidden="true">↗</span></Link>)}</div></section><FAQs /></>; }
function ProgramDetail() { const { slug } = useParams(); const p = programs.find(x => x.slug === slug || x.legacySlug === slug); if (!p) return <NotFound />; return <><SolutionHero slug={p.slug} name={p.name} tag={p.tag} image={p.image} content={solutionContent[p.slug]} /><section className="ac-section"><div className="ac-detail-grid"><div><Link className="ac-text-link" to="/solutions">← All solutions</Link><h2 className="ac-large-heading">{solutionContent[p.slug].heading}</h2><p className="ac-lead">{p.description}</p><Link className="ac-button" to={`/book-a-demo?program=${p.slug}`}>Book a Demo ↗</Link></div><aside className="ac-panel"><span className="ac-kicker">At a glance</span>{[["Format",p.format],["Business focus",p.focus],["Platform",p.coach]].map(([label,value]) => <div className="ac-detail-line" key={label}><span>{label}</span><strong>{value}</strong></div>)}<p>Contact our sales team for a free demo, pricing, and onboarding support.</p><Link className="ac-text-link" to="/contact">Contact our team ↗</Link></aside></div></section><ProductFeatureBlock slug={p.slug} points={p.points} /><SolutionDetails slug={p.slug} name={p.name} content={solutionContent[p.slug]} /><FAQs items={p.faqs} /></>; }
function Coaches() { return <><Hero tag="Employee Connect" title="Empower your sales team." text="Equip your frontline representatives with mobile sales tools, intelligent routes, and real-time performance insights." image="employee" /><section className="ac-section"><Intro label="Field Sales & Distribution Employee Empowerment" title="Tools to excel in the field." /><div className="ac-coach-grid">{coaches.map((c,i) => <article className="ac-coach" key={c.name}><div className="ac-image-wrap"><img src={asset(c.image)} alt={c.name} loading="lazy" /><span className="ac-image-label">0{i+1} / {c.specialty}</span></div><div className="ac-coach-copy"><span className="ac-kicker">{c.badge}</span><h3>{c.name}</h3><span className="ac-role">{c.role}</span><p>{c.bio}</p><Link className="ac-text-link" to={`/book-a-demo?coach=${encodeURIComponent(c.name)}`}>Explore Employee Connect ↗</Link></div></article>)}</div></section></>; }
function Facilities() { return <IntegrationsPage />; }
function Membership() { return <><Hero tag="Built for scale" title="Solutions for your business." text="Scalable SaaS solutions help consumer goods brands manage sales, distribution, and partner engagement at every stage of growth." /><section className="ac-section"><Intro label="Explore the platform" title="Grow with Probiz Connect.">Book a free consultation to discuss your requirements, custom solutions, and onboarding roadmap.</Intro><div className="ac-price-grid">{memberships.map((m,i) => <article className={`ac-price-card${i===1 ? " ac-featured" : ""}`} key={m.name}><span className="ac-kicker">{i===1 ? "Dealer & Distributor Management" : i===0 ? "Sales & Distribution" : "Partner Loyalty & Engagement"}</span><h3>{m.name}</h3><div className="ac-price">{m.price}<span> · Get a quote</span></div><p>{m.description}</p><ul>{m.perks.map(perk => <li key={perk}>✓ {perk}</li>)}</ul><Link className={`ac-button${i===1 ? " ac-button-light" : ""}`} to={`/book-a-demo?membership=${encodeURIComponent(m.name)}`}>Explore {m.name} ↗</Link></article>)}</div></section><FAQs /></>; }
function Events() { return <><CapabilitiesHero /><CapabilitiesBento /></>; }
function About() { return <><AboutHero /><section className="ac-section"><div className="ac-detail-grid"><div><span className="ac-kicker">Welcome to Probiz Connect</span><h2 className="ac-large-heading">Simplify sales.<br />Empower your business.</h2></div><div className="ac-prose"><p>Probiz Connect provides an eB2B SaaS platform tailored to each client’s unique needs, helping businesses efficiently manage operations at every growth stage.</p><p>Our experienced software architects, developers, designers, and project delivery managers work collaboratively with clients to deliver exceptional results.</p><p>Our mission is to simplify sales and distribution for SMEs across the globe and empower businesses to boost their sales.</p><Link className="ac-button" to="/book-a-demo">Book a Demo ↗</Link></div></div></section><section className="ac-section ac-soft" id="about-our-mission"><Intro label="Our mission · Our team · Our commitment" title="Built around your success." /><div className="ac-values">{[["01","Our Mission","Provide top-quality SaaS product solutions, exceed client expectations, and deliver innovative solutions that drive growth and success."],["02","Our Team","Experienced software architects, developers, designers, and project delivery managers work together to meet each client’s unique needs."],["03","Our Commitment","Deploy and maintain high-quality software applications that deliver value through expertise in architecture, coding, user interface design, and quality assurance."]].map(([n,title,text]) => <article key={n}><span className="ac-index">{n}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section><React.Suspense fallback={<section className="ac-section ac-soft" role="status">Loading your business journey…</section>}><AboutJourney /></React.Suspense><AboutTeam /><AboutProgress /></>; }
function Contact({ booking = false }: { booking?: boolean }) {
  const [params] = useSearchParams();
  const interest = params.get("membership") || programs.find(p => p.slug === params.get("program") || p.legacySlug === params.get("program"))?.name || params.get("coach") || params.get("interest") || "A product demo";
  const enquiry = useEnquiryEmail();
  const [today] = useState(() => {
    const key = new Intl.DateTimeFormat("en-CA", {timeZone:"Asia/Kolkata",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
    return new Date(`${key}T12:00:00`);
  });
  const todayKey = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,"0")}-${String(today.getDate()).padStart(2,"0")}`;
  const [preferredDate, setPreferredDate] = useState("");
  const [planningNotes, setPlanningNotes] = useState<CalendarNotes>({});
  if (!booking) return <ContactPage initialInterest={interest} />;
  return <div>
    <DemoHero />
    <React.Suspense fallback={<div className="demo-calendar-placeholder" role="status">Loading your demo planner…</div>}><DemoPlanner today={today} selectedDate={preferredDate} onDateSelect={value => { setPreferredDate(value); enquiry.clearFeedback(); }} notes={planningNotes} onNotesChange={value => { setPlanningNotes(value); enquiry.clearFeedback(); }} /></React.Suspense>
    <section className="ac-section"><div className="ac-contact-grid">
      <div><span className="ac-kicker">Get in Touch</span><h2 className="ac-large-heading">Let’s<br />connect!</h2><div className="ac-contact-links"><a href="mailto:info@dealerconnect.in"><span>Email us</span>info@dealerconnect.in</a><a href="tel:+919916199499"><span>Give us a call</span>+91 99161 99499</a><div><span>Find us</span>Bengaluru, Chennai and Coimbatore.</div></div><p className="ac-note">For a product demonstration, pricing, and onboarding support, reach out to our team.</p></div>
      <form className="ac-form" id="demo-enquiry-form" noValidate aria-busy={enquiry.sending} onChange={enquiry.clearFeedback} onSubmit={event => enquiry.submit(event, { interest, booking: true, notes: planningNotes })}>
        <fieldset className="enquiry-fields" disabled={enquiry.sending}>
          <h3>Tell us about yourself</h3><p>Share your details and we’ll help plan your Probiz Connect demo.</p>
          <div className="ac-form-row"><label>Your name *<input name="from_name" autoComplete="name" required minLength={2} placeholder="Jane Doe" maxLength={100} /></label><label>Email address *<input name="from_email" autoComplete="email" required type="email" maxLength={254} placeholder="jane@acme.com" /></label></div>
          <label>I’m interested in<select name="interest" defaultValue={interest}>{Array.from(new Set([interest,"A product demo",...programs.map(p=>p.name),...memberships.map(m=>m.name),"Integrations","Something else"])).map(x=><option key={x}>{x}</option>)}</select></label>
          <label>Preferred demo date <span className="demo-date-help">Optional</span><input type="date" name="date" min={todayKey} value={preferredDate} onChange={event=>setPreferredDate(event.target.value)} /><span className="demo-date-help">Your preferred date will be confirmed by our team.</span></label>
          <label>Tell us about your use case *<textarea name="message" required minLength={10} rows={5} placeholder="Tell us about your business and what you’d like to explore…" maxLength={3000} /></label>
          <label className="enquiry-newsletter"><input type="checkbox" name="newsletter" value="yes" /><span>Email me product news and updates from Probiz Connect. <small>(Optional)</small></span></label>
          <button className="ac-button" type="submit" disabled={enquiry.sending || enquiry.status === "success"}>{enquiry.sending ? "Sending your request…" : enquiry.status === "success" ? "Demo request sent" : "Send demo request"}</button>
        </fieldset>
        {enquiry.status === "success" && <p className="ac-form-status" role="status">Thank you. Your demo request has been sent. Our team will be in touch to confirm availability and discuss your requirements. <span>{enquiry.confirmationNotice}</span></p>}
        {enquiry.status === "error" && <p className="enquiry-error" role="alert">{enquiry.error} <a href="mailto:info@dealerconnect.in">Email our team</a></p>}
        <span className="ac-note">Your details are sent through EmailJS to respond to your enquiry. <Link to="/privacy">Privacy information</Link></span>
      </form>
    </div></section>
  </div>;
}

function Reviews() { return <WhyProbizPage />; }
function Shop() { return <><Hero compact tag="Company Brochure" title="Level up your brand’s sales." text="Discover an AI-powered eB2B cloud infrastructure platform for SMEs and consumer goods brands." image="growth" /><section className="ac-section"><Intro label="AI-powered eB2B SaaS" title="Digitise. Automate. Optimise.">Explore scalable solutions for sales and distribution management, partner loyalty, and seamless integrations.</Intro><div className="ac-values">{[["Insights","Gain valuable insights into sales trends and revenue generation through robust reporting tools."],["Growth Engine","Place orders effortlessly, track status in real time, and design rewards that match business goals."],["Loyalty","Establish a brand loyalty program for partners to strengthen your market presence."]].map(([title,text]) => <article key={title}><h3>{title}</h3><p>{text}</p><Link className="ac-text-link" to={`/contact?interest=${encodeURIComponent(title)}`}>Request the brochure ↗</Link></article>)}</div></section></>; }
function Careers() { return <><Hero compact tag="Our Team" title="Expertise that drives growth." text="Software architects, developers, designers, and project delivery managers dedicated to exceptional results." image="partner" /><section className="ac-section"><div className="ac-detail-grid"><div><span className="ac-kicker">About our team</span><h2 className="ac-large-heading">People make<br />the difference.</h2></div><div className="ac-prose"><p>Our team collaborates with clients to ensure their unique needs are met through a high-quality eB2B SaaS platform.</p><p>We combine software architecture, coding, user interface design, and quality assurance to deliver value to subscribers.</p><Link className="ac-button" to="/contact?interest=Careers">Get in Touch ↗</Link></div></div></section></>; }
function Policy({ privacy = false }: { privacy?: boolean }) { return <><Hero compact tag="Company information" title={privacy ? "Your privacy matters." : "Website information."} text={privacy ? "How enquiries work on this website and where to ask questions about your information." : "Information about using this website and enquiring about Probiz Connect."} /><section className="ac-section ac-policy"><h2>{privacy ? "Website privacy information" : "Website & demo information"}</h2>{privacy ? <><h3>Enquiries</h3><p>Contact and demo forms send your name, email address, newsletter preference, and enquiry details through EmailJS to Probiz Connect. Demo requests also include your selected area of interest, preferred date, and discussion notes. These details are used to respond to your enquiry. Product news is optional and only requested when you tick the newsletter checkbox.</p><h3>External services</h3><p>This website serves illustrations from its own asset library, loads illustrative portraits from Random User, and loads fonts from Google Fonts. Those providers receive the technical connection information needed to deliver their resources.</p><h3>Questions about your information</h3><p>Contact <a href="mailto:info@dealerconnect.in">info@dealerconnect.in</a> to ask about an enquiry you have sent or request information about Probiz Connect’s handling of personal data.</p></> : <><h3>Demos and availability</h3><p>Website enquiries are requests for information. A demo or service arrangement is confirmed only after agreement with Probiz Connect.</p><h3>Solutions and pricing</h3><p>Published solutions describe Probiz Connect’s capabilities. Contact the team to confirm pricing, access, availability, and applicable service terms.</p><h3>Using the platform</h3><p>Discuss your business requirements, existing systems, and onboarding needs with the team before using the platform.</p><h3>Questions</h3><p><Link to="/contact">Contact Probiz Connect</Link> for complete service agreements and demo arrangements.</p></>}</section></>; }
function NotFound() { return <section className="ac-section ac-not-found"><span className="ac-kicker">404 / Page not found</span><h1>Hmm... we can’t find<br />that page.</h1><p>The page you’re looking for does not exist or has been moved. Let’s you back on track.</p><Link className="ac-button" to="/">Back to home ↗</Link><Link className="ac-text-link" to="/solutions">Explore solutions</Link></section>; }

function RouterContent() {
  const location = useLocation(); const navigate = useNavigate(); const home = location.pathname === "/";
  useLayoutEffect(() => {
    document.body.classList.toggle("academy-inner-page", !home);
    document.querySelector<HTMLElement>("#main-content")!.inert = !home;
    document.title = home ? "Probiz Connect — AI-Powered eB2B Cloud Platform" : `${programs.find(p=>location.pathname===`/features/${p.slug}`)?.name || (location.pathname === "/features/integrations" ? "Integrations" : titles[location.pathname.split("/")[1]]) || "Page not found"} — Probiz Connect`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", home ? "An AI-powered eB2B cloud infrastructure platform for sales and distribution management." : "Explore Probiz Connect solutions for sales, dealers, field employees, partner loyalty, and integrations.");
    window.dispatchEvent(new Event("baseline:navigate"));
    window.scrollTo({ top: 0, behavior: "instant" });
    if (location.hash) requestAnimationFrame(() => document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView());
    else requestAnimationFrame(() => { document.querySelector<HTMLElement>(home ? "#hero-title" : "#academy-router-root h1")?.focus({ preventScroll: true }); });
    window.dispatchEvent(new Event("resize"));
  }, [location.pathname, location.hash, home]);
  useEffect(() => {
    const handle = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element).closest<HTMLAnchorElement>("a[href]");
      if (!anchor || anchor.hasAttribute("download") || (anchor.target && anchor.target !== "_self")) return;
      if (anchor.closest("[data-router-nav]")) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin || !["http:","https:"].includes(url.protocol)) return;
      if (url.pathname === location.pathname && url.search === location.search && url.hash) return;
      event.preventDefault(); event.stopImmediatePropagation();
      document.getElementById("menu-close-btn")?.click();
      document.getElementById("modal-close-btn")?.click();
      const update = () => flushSync(() => navigate(url.pathname + url.search + url.hash));
      const doc = document as Document & { startViewTransition?: (callback: () => void) => { finished: Promise<void> } };
      if (doc.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) doc.startViewTransition(update).finished.catch(() => {});
      else update();
    };
    document.addEventListener("click", handle, true);
    return () => document.removeEventListener("click", handle, true);
  }, [navigate, location.pathname, location.search]);
  return <div className="ac-app"><a className="ac-skip" href={home ? "#main-content" : "#academy-page-content"}>Skip to content</a>{!home && <InnerNavbar />}{!home && <div className="ac-breadcrumb"><Link to="/">Home</Link><span>/</span><span>{programs.find(p => location.pathname === `/features/${p.slug}`)?.name || (location.pathname === "/features/integrations" ? "Integrations" : titles[location.pathname.split("/")[1]]) || "Page"}</span></div>}<main id="academy-page-content" className={home ? "ac-home-route" : "ac-page-enter"} key={location.pathname}><Routes><Route path="/" element={null} /><Route path="/programs" element={<Programs />} /><Route path="/solutions" element={<Programs />} /><Route path="/programs/:slug" element={<ProgramDetail />} /><Route path="/features/integrations" element={<Facilities />} /><Route path="/features/:slug" element={<ProgramDetail />} /><Route path="/coaches" element={<Coaches />} /><Route path="/facilities" element={<Facilities />} /><Route path="/membership" element={<Membership />} /><Route path="/platform" element={<Membership />} /><Route path="/events" element={<Events />} /><Route path="/capabilities" element={<Events />} /><Route path="/about" element={<About />} /><Route path="/contact" element={<Contact key={location.search} />} /><Route path="/book-a-visit" element={<Contact booking key={location.search} />} /><Route path="/book-a-demo" element={<Contact booking key={location.search} />} /><Route path="/reviews" element={<Reviews />} /><Route path="/why-probiz" element={<Reviews />} /><Route path="/shop" element={<Shop />} /><Route path="/brochure" element={<Shop />} /><Route path="/careers" element={<Careers />} /><Route path="/team" element={<Careers />} /><Route path="/privacy" element={<Policy privacy />} /><Route path="/terms" element={<Policy />} /><Route path="*" element={<NotFound />} /></Routes></main>{home ? createPortal(<ProbizFooter />, document.getElementById("home-footer-root")!) : <ProbizFooter />}</div>;
}
createRoot(document.getElementById("academy-router-root")!).render(<BrowserRouter><RouterContent /></BrowserRouter>);
