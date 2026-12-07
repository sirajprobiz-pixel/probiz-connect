import { useId, useRef, useState, type CSSProperties } from "react";
import { useHeroPointer } from "../../hooks/use-hero-pointer";
import brandLogo from "../../assets/bgless1.png";
import "./syntra-hero.css";

// Rounded isometric geometry adapted from the supplied Syntra component.
const ISO_X = 0.866
const ISO_Y = 0.5

const CX = 500
const CY = 500

type SlabType = {
  // half the side length of the square footprint
  half: number

  // corner radius of the footprint
  radius: number

  // screen y of the top face centre
  top: number

  // vertical thickness
  depth: number
}

type Point = [number, number]

const project = (x: number, y: number, cx = CX, cy = CY): Point => {
  return [cx + (x - y) * ISO_X, cy + (x + y) * ISO_Y]
}

// Rounded square in plane coordinates, walked once around.
const footprint = (half: number, radius: number, steps = 14): Point[] => {
  const r = Math.min(radius, half)
  const c = half - r

  const corners: [number, number, number][] = [
    [c, c, 0],
    [-c, c, 90],
    [-c, -c, 180],
    [c, -c, 270]
  ]

  const pts: Point[] = []

  for (const [ox, oy, start] of corners) {
    for (let i = 0; i <= steps; i++) {
      const a = ((start + (90 * i) / steps) * Math.PI) / 180

      pts.push([ox + r * Math.cos(a), oy + r * Math.sin(a)])
    }
  }

  return pts
}

const toPath = (pts: Point[]) => `M${pts.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join('L')}Z`

const topPath = (slab: SlabType, inset = 0, cx = CX, dy = 0) => {
  const half = slab.half - inset
  const radius = Math.max(slab.radius - inset, 1)

  return toPath(footprint(half, radius).map(([x, y]) => project(x, y, cx, slab.top + dy)))
}

// A vertically extruded convex shape is the convex hull of its top and bottom outlines.
const hull = (points: Point[]): Point[] => {
  const pts = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1])
  const cross = (o: Point, a: Point, b: Point) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])

  const build = (list: Point[]) => {
    const out: Point[] = []

    for (const p of list) {
      while (out.length >= 2 && cross(out[out.length - 2], out[out.length - 1], p) <= 0) out.pop()
      out.push(p)
    }

    out.pop()

    return out
  }

  return [...build(pts), ...build([...pts].reverse())]
}

const bodyPath = (slab: SlabType, inset = 0) => {
  const half = slab.half - inset
  const radius = Math.max(slab.radius - inset, 1)
  const outline = footprint(half, radius)
  const upper = outline.map(([x, y]) => project(x, y, CX, slab.top))
  const lower = outline.map(([x, y]) => project(x, y, CX, slab.top + slab.depth))

  return toPath(hull([...upper, ...lower]))
}

// A point on one of the two visible side faces. u runs along the face, v down its thickness.
const facePoint = (slab: SlabType, side: 'left' | 'right', u: number, v: number): Point => {
  const { half, top, depth } = slab

  if (side === 'left') {
    const [x, y] = project(-half + 2 * half * u, half, CX, top)

    return [x, y + depth * v]
  }

  const [x, y] = project(half, half - 2 * half * u, CX, top)

  return [x, y + depth * v]
}

// Transform that lays a local (x, y) rectangle onto a side face, or onto a top plane.
const FACE_MATRIX = {
  left: `${ISO_X} ${ISO_Y} 0 1`,
  right: `${ISO_X} ${-ISO_Y} 0 1`,
  top: `${ISO_X} ${ISO_Y} ${-ISO_X} ${ISO_Y}`
}

const LAYERS = [
  { half: 168, radius: 40, top: 530, depth: 24 },
  { half: 151, radius: 36, top: 500, depth: 22 },
  { half: 134, radius: 32, top: 470, depth: 20 },
  { half: 117, radius: 28, top: 440, depth: 18 },
];
const LABELS = ["Sales Connect", "Dealer Connect", "Employee Connect", "Partner Connect"];
const LIFT = [82, 12, -58, -128];

// Geometry is immutable: build these paths once, rather than during React renders.
const GEOMETRY = LAYERS.map(slab => ({
  body: bodyPath(slab), top: topPath(slab), rim: topPath(slab, 5), groove: topPath(slab, 15),
  seam: topPath({ ...slab, top: slab.top + slab.depth - 2 }, 2),
  indicators: [0, 1, 2].map(n => facePoint(slab, "left", .36 + n * .09, .55)),
}));

function CoreLayer({ index, id }: { index: number; id: string }) {
  const slab = LAYERS[index];
  const paths = GEOMETRY[index];
  return <g className="probiz-core-layer" style={{ "--core-lift": `${LIFT[index]}px`, "--core-delay": `${index * 45}ms` } as CSSProperties}>
    <path d={paths.body} fill={`url(#${id}-side)`} stroke="#b6c7db" strokeWidth="1" />
    <path d={paths.top} fill={`url(#${id}-top)`} stroke="#ccd9e8" strokeWidth="1" />
    <path d={paths.rim} fill="none" stroke="white" strokeWidth="1.5" />
    <path d={paths.groove} fill="none" stroke="#d8e4f1" />
    <path d={paths.seam} fill="none" stroke="#6d9edb" strokeWidth="2" opacity=".6" />
    {index === 3 ? <image href={brandLogo} x="-48" y="-48" width="96" height="96" transform={`translate(${CX} ${slab.top}) matrix(${FACE_MATRIX.top} 0 0)`} /> :
      <g transform={`translate(${CX} ${slab.top}) matrix(${FACE_MATRIX.top} 0 0)`}><rect x="-22" y="-22" width="44" height="44" rx="12" fill="#e0ecfb" /><text textAnchor="middle" dominantBaseline="central" fill="#2862bd" fontSize="17" fontFamily="inherit">0{index + 1}</text></g>}
    <g fill="#7ca4d7">{paths.indicators.map(([x, y], n) => <circle key={n} cx={x} cy={y} r="2" />)}</g>
  </g>;
}

/** Reference-style stacked core with an accessible hover, touch, and keyboard expansion. */
export default function SyntraHero() {
  const ref = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);
  useHeroPointer(ref);
  const id = `probiz-core-${useId().replace(/:/g, "")}`;
  return <div ref={ref} className="probiz-syntra" data-expanded={expanded ? "true" : "false"} role="group" aria-label="Sales, Dealer, Employee, and Partner Connect in one platform"
    onPointerEnter={event => { if (event.pointerType === "mouse") setExpanded(true); }}
    onPointerLeave={event => { if (event.pointerType === "mouse" && !ref.current?.contains(document.activeElement)) setExpanded(false); }}>

    <div className="probiz-syntra-light" aria-hidden="true" />
    <div className="probiz-syntra-tilt">
    <svg viewBox="0 120 1000 780" aria-hidden="true" className="probiz-syntra-art">
      <defs>
        <linearGradient id={`${id}-side`} x1="0" y1="0" x2="1" y2="0"><stop stopColor="#e8eef6" /><stop offset=".5" stopColor="#c8d5e5" /><stop offset="1" stopColor="#e0e9f5" /></linearGradient>
        <linearGradient id={`${id}-top`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff" /><stop offset="1" stopColor="#ecf3fb" /></linearGradient>
        <radialGradient id={`${id}-shadow`}><stop stopColor="#244d80" stopOpacity=".5" /><stop offset="1" stopColor="#244d80" stopOpacity="0" /></radialGradient>
      </defs>
      <g fill="#ffffff80" stroke="#d9e2ed" opacity=".45"><rect width="230" height="200" rx="20" transform="matrix(.866 -.5 0 1 240 305)"/><rect width="230" height="200" rx="20" transform="matrix(.866 .5 0 1 540 170)"/></g>
      <g stroke="#9eb8d1" strokeWidth="1" fill="none" opacity=".17">{[-2,-1,0,1,2].map(n => <g key={n}><path d={`M${180+n*95} 370 l500 290`} /><path d={`M${820+n*95} 370 l-500 290`} /></g>)}</g>
      <ellipse cx="500" cy="525" rx="410" ry="232" fill="none" stroke="#c7d7e9" strokeDasharray="3 7" opacity=".55" />
      <ellipse cx="500" cy="525" rx="350" ry="196" fill="none" stroke="#d9e4ef" />
      <g fill="#fff" stroke="#9cb8db"><circle cx="164" cy="470" r="7"/><circle cx="754" cy="388" r="5"/><circle cx="719" cy="678" r="8"/><circle cx="455" cy="755" r="4"/></g>
      <ellipse cx="500" cy="675" rx="290" ry="85" fill={`url(#${id}-shadow)`} opacity=".1" />
      {LAYERS.map((_, i) => <CoreLayer key={i} index={i} id={id} />)}
      {LAYERS.map((slab, i) => { const left = i % 2 === 0; const y = slab.top + LIFT[i] + slab.depth / 2; const x = left ? 245 : 755;
        return <g key={i} className="probiz-core-label">
          <path d={`M${left ? 500-slab.half*1.5 : 500+slab.half*1.5} ${y} H${x}`} fill="none" stroke="#83a9da" strokeWidth="1.3" />
          <circle cx={x} cy={y} r="3" fill="#2862bd" />
          <rect x={left ? 5 : 770} y={y-41} width="225" height="82" rx="16" fill="#ffffffee" stroke="#dbe4f0" />
          <text x={left ? 23 : 788} y={y-8} fill="#345372" fontFamily="inherit" fontSize="18">{LABELS[i]}</text>
          <text x={left ? 23 : 788} y={y+18} fill="#7a899a" fontFamily="inherit" fontSize="12">{["Order processing & stock visibility", "Order and inventory tracking", "Mobile tools for field sales", "Loyalty and reward programmes"][i]}</text>
        </g>;
      })}
    </svg></div>
    <div className="probiz-syntra-cursor" aria-hidden="true"><span /></div>
    <button className="probiz-core-toggle" type="button" aria-expanded={expanded} aria-label={expanded ? "Collapse the four connected platform layers" : "Explore the four connected platform layers"} onClick={() => setExpanded(value => !value)} onBlur={() => setExpanded(false)} />
    <div className="probiz-syntra-caption"><span /><span className="probiz-core-hint-desktop">Hover to explore the connections</span><span className="probiz-core-hint-touch">Tap to explore the connections</span></div>
  </div>;
}
