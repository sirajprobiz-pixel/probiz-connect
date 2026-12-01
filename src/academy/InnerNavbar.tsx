import brandLogo from "../assets/bgless1.png";
import { Link, useLocation } from "react-router-dom";
import { CalendarDays, CircleDot, Flag, Layers, Mail, Users, BookOpen } from "lucide-react";
import { LiquidNavbar, type LiquidNavItem } from "../components/ui/liquid-glass-navbar";
import { activeInnerNav, innerNavItems } from "./inner-nav-items";
import "./inner-navbar.css";

const icons = [CircleDot, Users, Flag, Layers, CalendarDays, BookOpen, Mail];
const items: LiquidNavItem[] = innerNavItems.map((item, index) => {
  const Icon = icons[index];
  return { ...item, icon: <Icon size={17} strokeWidth={1.6} aria-hidden="true" />, fx: index === 4 ? "pop" : "wave" };
});

export function InnerNavbar() {
  const { pathname } = useLocation();
  return <header className="ac-liquid-header">
    <Link to="/" className="ac-brand" aria-label="Probiz Connect home"><img src={brandLogo} alt="" width={40} height={40} style={{ objectFit: "contain", flexShrink: 0 }} />Probiz Connect</Link>
    <div className="ac-liquid-nav-scroll"><LiquidNavbar items={items} active={activeInnerNav(pathname)} tone="light" sound={false} /></div>
    <Link to="/book-a-demo" className="ac-button ac-liquid-cta" aria-current={pathname.replace(/\/+$/, "") === "/book-a-demo" ? "page" : undefined}>Book a Demo <span aria-hidden="true">↗</span></Link>
  </header>;
}
