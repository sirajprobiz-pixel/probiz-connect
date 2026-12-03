import { useRef, useState } from "react";
import { useAnimationActivity } from "../hooks/use-animation-activity";
import { Link } from "react-router-dom";
import { LiquidAccordion } from "../components/ui/liquid-glass-accordion";
import { motion, useReducedMotion } from "framer-motion";
import { Mail, Phone, MapPin, Copy, Check, Send, CalendarDays, Sparkles, Network, Headphones, MessageCircle } from "lucide-react";
import { useEnquiryEmail } from "../hooks/use-enquiry-email";
import brandLogo from "../assets/bgless1.png";
import "./contact-experience.css";

const topics = ["A product demo", "Sales & distribution", "Partner loyalty", "Integrations", "Something else"];
const questions = [
  ["What should I include in my enquiry?", "Tell us a little about your business, the team or network you manage, and what you’d like to improve. You don’t need a finished brief to start a conversation."],
  ["Can I see the platform before deciding?", "Absolutely. Book a product demo and share the areas you’d like to explore. Our team will confirm a suitable time and walk you through the relevant solutions."],
  ["Can you help with our existing systems?", "Share the software and workflows you already use. Our team can discuss integration requirements and which options fit your business."],
  ["How does this contact form work?", "Your enquiry is sent directly to our team through EmailJS. You’ll see a confirmation here once it has been sent. You can also email or call us directly using the details on this page."],
];

export function ContactPage({ initialInterest }: { initialInterest: string }) {
  const reduced = useReducedMotion();
  const signalRef = useRef<HTMLDivElement>(null);
  const signalActive = useAnimationActivity(signalRef);
  const demoArtRef = useRef<HTMLDivElement>(null);
  const demoArtActive = useAnimationActivity(demoArtRef);
  const [topic, setTopic] = useState(initialInterest);
  const enquiry = useEnquiryEmail();
  const [copyStatus, setCopyStatus] = useState("");
  const reveal = { initial: reduced ? false as const : { opacity: 0, y: 26 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: .12 }, transition: { duration: .65, ease: [.22, 1, .36, 1] as const } };

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText("info@dealerconnect.in");
      setCopyStatus("Email address copied");
    } catch { setCopyStatus("Copy this address: info@dealerconnect.in"); }
  }


  return <div className="contact-v2">
    <section className="ct-hero" aria-labelledby="contact-title">
      <div className="ct-hero-grid" aria-hidden="true" />
      <motion.div className="ct-hero-copy" {...reveal}>
        <span className="ct-eyebrow ct-eyebrow-light"><span className="ct-mini-line" /> THE NEXT STEP STARTS HERE</span>
        <h1 id="contact-title" tabIndex={-1}>A simple hello.<br /><span>A whole new<br className="ct-desktop-break" /> possibility.</span></h1>
        <p>Great businesses are built on great connections.<br className="ct-desktop-break" /> Let’s make your next one count.</p>
        <div className="ct-hero-actions"><a href="#contact-enquiry-form" onClick={event => { event.preventDefault(); document.getElementById("contact-enquiry-form")?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" }); }} className="ct-button ct-button-white"><MessageCircle size={18} aria-hidden="true" /> Let’s talk business</a><Link to="/book-a-demo" className="ct-text-link">Explore a demo</Link></div>
        <div className="ct-hero-bottom"><span>SALES. PEOPLE. PARTNERS.</span><span>ALL CONNECTED.</span></div>
      </motion.div>
      <motion.div ref={signalRef} data-motion-active={signalActive} className="ct-signal" {...reveal} transition={{ duration: .9, delay: reduced ? 0 : .15 }} aria-hidden="true">
        <div className="ct-signal-ring ct-signal-ring-a" /><div className="ct-signal-ring ct-signal-ring-b" /><div className="ct-signal-ring ct-signal-ring-c" />
        <svg className="ct-signal-lines" viewBox="0 0 500 500"><path d="M250 250L95 120M250 250L405 155M250 250L105 375M250 250L390 370" /><path className="ct-signal-flow" d="M95 120L250 250L390 370M105 375L250 250L405 155" /></svg>
        <div className="ct-signal-core"><img src={brandLogo} alt="" /><span>PROBIZ CONNECT</span></div>
        <div className="ct-node ct-node-one"><Network size={22} /><span>Your network</span></div>
        <div className="ct-node ct-node-two"><Sparkles size={22} /><span>Your next idea</span></div>
        <div className="ct-node ct-node-three"><Headphones size={22} /><span>Our expertise</span></div>
        <div className="ct-node ct-node-four"><MessageCircle size={22} /><span>One conversation</span></div>
        <span className="ct-signal-caption">BETTER TOGETHER, BY DESIGN.</span>
      </motion.div>
    </section>

    <section className="ct-channel-strip" aria-label="Ways to connect">
      <motion.a {...reveal} href="mailto:info@dealerconnect.in" className="ct-channel"><span className="ct-icon"><Mail size={22} /></span><span><small>WRITE TO US</small><strong>info@dealerconnect.in</strong><span>Questions, ideas, or a quick hello.</span></span></motion.a>
      <motion.a {...reveal} href="tel:+919916199499" className="ct-channel"><span className="ct-icon"><Phone size={22} /></span><span><small>LET’S TALK</small><strong>+91 99161 99499</strong><span>A real conversation with our team.</span></span></motion.a>
      <motion.div {...reveal} className="ct-channel"><span className="ct-icon"><MapPin size={22} /></span><span><small>BASED IN INDIA</small><strong>Three cities. One connected team.</strong><span>Bengaluru · Chennai · Coimbatore</span></span></motion.div>
    </section>

    <section className="ct-enquiry" aria-labelledby="ct-enquiry-title">
      <motion.div className="ct-enquiry-intro" {...reveal}>
        <span className="ct-eyebrow">LET’S GET TO KNOW YOUR BUSINESS</span>
        <h2 id="ct-enquiry-title">Bring your ideas.<br /><span>We’ll bring<br />the possibilities.</span></h2>
        <p>Tell us where you are and where you want to go. We’ll help you find the right connections to get there.</p>
        <div className="ct-expect"><h3>A conversation, built around you.</h3><ul><li><Check size={16} /> Explore solutions for your business</li><li><Check size={16} /> Talk through your existing workflows</li><li><Check size={16} /> Find a useful next step together</li></ul></div>
        <div className="ct-direct"><span>Prefer to write directly?</span><button type="button" onClick={copyEmail}>{copyStatus === "Email address copied" ? <Check size={16} /> : <Copy size={16} />} Copy our email</button><p role="status" aria-live="polite">{copyStatus}</p></div>
      </motion.div>
      <motion.form {...reveal} className="ct-form" id="contact-enquiry-form" noValidate aria-busy={enquiry.sending} onChange={enquiry.clearFeedback} onSubmit={event => enquiry.submit(event, { interest: topic })}>
        <fieldset className="enquiry-fields" disabled={enquiry.sending}>
        <div className="ct-form-top"><span className="ct-form-icon"><Send size={22} /></span><span>A LITTLE ABOUT YOU.<br /><strong>A great place to start.</strong></span></div>
        <fieldset className="ct-topics"><legend>What brings you here?</legend><div>{Array.from(new Set([...topics, initialInterest])).map(item => <button key={item} type="button" aria-pressed={topic === item} onClick={() => { setTopic(item); enquiry.clearFeedback(); }} className={topic === item ? "is-selected" : ""}>{topic === item && <Check size={14} aria-hidden="true" />}{item}</button>)}</div></fieldset>
        <div className="ct-form-row"><label>Your name <span aria-hidden="true">*</span><input name="from_name" required minLength={2} autoComplete="name" placeholder="Alex Morgan" maxLength={100} onChange={() => enquiry.clearFeedback()} /></label><label>Work email <span aria-hidden="true">*</span><input name="from_email" required type="email" autoComplete="email" placeholder="alex@company.com" maxLength={254} onChange={() => enquiry.clearFeedback()} /></label></div>
        <label>What would you like to explore? *<textarea name="message" required minLength={10} rows={4} maxLength={3000} placeholder="A little about your business and what you have in mind…" onChange={() => enquiry.clearFeedback()} /></label>
        <label className="enquiry-newsletter"><input type="checkbox" name="newsletter" value="yes" /><span>Email me product news and updates from Probiz Connect. <small>(Optional)</small></span></label><p className="ct-form-helper">Your enquiry goes directly to the Probiz Connect team.</p>
        <button className="ct-button ct-button-blue" type="submit" disabled={enquiry.sending || enquiry.status === "success"}><Mail size={18} aria-hidden="true" />{enquiry.sending ? "Sending your enquiry…" : enquiry.status === "success" ? "Enquiry sent" : "Send my enquiry"}</button></fieldset>
        {enquiry.status === "success" && <motion.div initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="ct-prepared" role="status"><Check size={20} /><div><strong>Thank you. Your enquiry has been sent.</strong><p>Your message has been sent successfully. Our team will be in touch.</p><p>{enquiry.confirmationNotice}</p></div></motion.div>}
        {enquiry.status === "error" && <p className="enquiry-error" role="alert">{enquiry.error} <a href="mailto:info@dealerconnect.in">Email our team</a></p>}
        <p className="ct-privacy">Your details are sent through EmailJS to respond to your enquiry. <Link to="/privacy">Privacy information</Link></p>
      </motion.form>
    </section>

    <motion.section className="ct-demo" {...reveal} aria-labelledby="ct-demo-title"><div ref={demoArtRef} data-motion-active={demoArtActive} className="ct-demo-art" aria-hidden="true"><CalendarDays /><span>Let’s make time<br />for your next move.</span></div><div><span className="ct-eyebrow">SEE THE POSSIBILITIES</span><h2 id="ct-demo-title">Less imagining.<br />More <span>“that’s what we need.”</span></h2><p>Take a closer look at how Probiz connects your sales, field teams, dealers, and partners.</p><Link className="ct-button ct-button-blue" to="/book-a-demo">Book a product demo</Link></div></motion.section>

    <section className="ct-faq" aria-labelledby="ct-faq-title"><motion.div {...reveal}><span className="ct-eyebrow">BEFORE WE SAY HELLO</span><h2 id="ct-faq-title">A few things<br /><span>you might wonder.</span></h2><p>Still have a question? We’re just an email away.</p></motion.div><motion.div {...reveal} className="ct-faq-list"><LiquidAccordion items={questions.map(([question, answer]) => ({ question, answer }))} defaultOpen={0} sound={false} /></motion.div></section>
  </div>;
}
