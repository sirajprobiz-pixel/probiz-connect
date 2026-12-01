import type { CSSProperties } from "react";
import "./arc-list.css";

type ArcItem = { title: string; subtitle: string; image: string; alt: string };
type ArcListProps = {
  items: ArcItem[];
  active: number;
  onChange: (index: number) => void;
  id: string;
  label: string;
};

// Original local component; does not include React Bits Pro source.
export default function ArcList({ items, active, onChange, id, label }: ArcListProps) {
  const item = items[active];
  if (!item) return null;
  const select = (index: number) => {
    onChange(index);
    document.getElementById(`${id}-tab-${index}`)?.focus();
  };
  return <div className="solution-arc">
    <div className="solution-arc-preview">
      <div className="solution-arc-image" key={item.image}>
        <img src={item.image} alt={item.alt} loading="lazy" />
      </div>
      <div className="solution-arc-caption"><span>One platform. Every connection.</span><span>{active + 1} / {items.length}</span></div>
    </div>
    <div className="solution-arc-titles" role="tablist" aria-label={label} aria-orientation="vertical"
      onKeyDown={event => {
        const next = event.key === "ArrowDown" || event.key === "ArrowRight" ? (active + 1) % items.length
          : event.key === "ArrowUp" || event.key === "ArrowLeft" ? (active - 1 + items.length) % items.length
          : event.key === "Home" ? 0 : event.key === "End" ? items.length - 1 : null;
        if (next !== null) { event.preventDefault(); select(next); }
      }}>
      {items.map((entry, index) => {
        const offset = index - active;
        return <button key={entry.title} type="button" role="tab" id={`${id}-tab-${index}`}
          aria-selected={active === index} aria-controls={`${id}-panel`} tabIndex={active === index ? 0 : -1}
          className="solution-arc-tab" onClick={() => onChange(index)}
          style={{ "--arc-y": `${offset * 76}px`, "--arc-x": `${Math.abs(offset) * 18}px`, "--arc-angle": `${offset * 5}deg` } as CSSProperties}>
          <span className="solution-arc-title">{entry.title}</span>
          <span className="solution-arc-subtitle">{entry.subtitle}</span>
        </button>;
      })}
    </div>
    <p className="solution-arc-hint">Choose a solution to explore your next stage of growth.</p>
  </div>;
}
