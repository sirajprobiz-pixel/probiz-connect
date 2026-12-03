// A fixed SVG point cloud; CSS handles motion, with no canvas or frame loop.
const dots = Array.from({length:160},(_,i)=>{
  const y=1-2*(i+.5)/160;
  const radius=Math.sqrt(1-y*y);
  const angle=i*Math.PI*(3-Math.sqrt(5));
  return {x:150+126*radius*Math.cos(angle),y:150+126*y,opacity:.25+.65*(Math.sin(angle)+1)/2};
});
export default function ParticleSphereAnimation() {
  return <svg viewBox="0 0 300 300" className="integration-particle-sphere" aria-hidden="true"><circle cx="150" cy="150" r="130" fill="#0b2c5b"/>{dots.map((dot,i)=><circle key={i} cx={dot.x} cy={dot.y} r="1.7" fill="#88bcff" opacity={dot.opacity}/>)}<ellipse cx="150" cy="150" rx="126" ry="50" fill="none" stroke="#75adfa" strokeOpacity=".25"/><ellipse cx="150" cy="150" rx="62" ry="126" fill="none" stroke="#75adfa" strokeOpacity=".25"/></svg>;
}
