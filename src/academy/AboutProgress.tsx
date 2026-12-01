import { memo, useEffect, useLayoutEffect, useRef, useState } from "react";
import { PeakChart } from "../components/ui/peak-chart";
import { Reveal } from "../components/Reveal";
import "./about-progress.css";

type Period = "Weekly" | "Monthly" | "Yearly";
const periods: Period[] = ["Weekly", "Monthly", "Yearly"];
const labels: Record<Period, string[]> = {
  Weekly: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  Monthly: ["Week 1", "Week 2", "Week 3", "Week 4"],
  Yearly: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
};
const metrics = [
  { title: "Sales analytics", caption: "Sales trends & revenue insights", accent: "#4f8ef7", suffix: "", series: {
    Weekly: [18, 24, 20, 32, 38, 46, 42], Monthly: [120, 148, 176, 208], Yearly: [80, 96, 110, 124, 145, 132, 160, 172, 184, 190, 198, 208],
  } },
  { title: "Dealer network", caption: "Centralised dealer management", accent: "#2ec99a", suffix: "", series: {
    Weekly: [12, 16, 14, 22, 28, 36, 32], Monthly: [64, 72, 86, 96], Yearly: [32, 38, 42, 48, 56, 60, 66, 72, 76, 84, 90, 96],
  } },
  { title: "Performance tracking", caption: "Make data-driven decisions", accent: "#e5a65b", suffix: "%", series: {
    Weekly: [54, 58, 56, 64, 68, 72, 76], Monthly: [58, 64, 72, 82], Yearly: [42, 46, 48, 54, 58, 56, 62, 66, 72, 74, 78, 82],
  } },
  { title: "Partner engagement", caption: "Loyalty & reward programs", accent: "#b18af2", suffix: "", series: {
    Weekly: [4, 6, 5, 8, 10, 14, 12], Monthly: [28, 36, 44, 56], Yearly: [12, 16, 20, 18, 26, 30, 34, 38, 42, 48, 52, 56],
  } },
];

const ProgressCard = memo(function ProgressCard({ metric, width }: { metric: typeof metrics[number]; width: number }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setReady(true); observer.disconnect(); }
    }, { rootMargin: "120px 0px" });
    observer.observe(host);
    return () => observer.disconnect();
  }, []);
  const [period, setPeriod] = useState<Period>("Monthly");
  const data = metric.series[period];
  return <div ref={hostRef} style={{ width, height: width * 696 / 540 }}>{ready ? <PeakChart width={width} title={metric.title} caption={metric.caption} accent={metric.accent} data={data} labels={labels[period]} value={data[data.length - 1]} valueSuffix={metric.suffix} updatedText="Sample data" periods={periods} period={period} onPeriodChange={value => setPeriod(value as Period)} font='"Onest", system-ui, sans-serif' /> : <div className="ac-progress-placeholder"><span>{metric.title}</span><strong>{data[data.length - 1]}{metric.suffix}</strong></div>}</div>;
});

export function AboutProgress() {
  const gridRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(300);
  useLayoutEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const measure = () => {
      const columns = getComputedStyle(grid).gridTemplateColumns.split(" ").length;
      const gap = parseFloat(getComputedStyle(grid).columnGap) || 0;
      setWidth(Math.max(1, Math.min(380, Math.floor((grid.clientWidth - gap * (columns - 1)) / columns))));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(grid);
    return () => observer.disconnect();
  }, []);
  return <section className="ac-about-progress" aria-labelledby="about-progress-title">
    <Reveal className="ac-progress-intro"><span className="ac-kicker">Cutting-edge technology</span><h2 id="about-progress-title">Built for scale.<br /><em>Driven by insights.</em></h2><p>Gain valuable insights into sales trends and revenue generation through robust reporting tools. Explore sales, dealer, performance, and partner analytics.</p></Reveal>
    <div className="ac-progress-grid" ref={gridRef}>{metrics.map((metric, index) => <Reveal className="ac-progress-card" key={metric.title} delay={index % 2 * .1}><ProgressCard metric={metric} width={width} /></Reveal>)}</div>
    <p className="ac-progress-note">Illustrative business data to demonstrate the charts. Select a period on each card to explore.</p>
  </section>;
}
