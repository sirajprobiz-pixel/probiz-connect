import { useState } from "react";
import { createRoot } from "react-dom/client";
import { TestimonialGlobe } from "./components/ui/testimonial-globe";
import { globeReviews } from "./globe-reviews";
import "./testimonial-globe.css";

function HomeGlobe() {
  const [playing, setPlaying] = useState(true);
  return <>
    <TestimonialGlobe items={globeReviews} eyebrow="Probiz Connect · Platform showcase" heading="Connect your business ecosystem." caption="Explore sales, dealer, employee, and partner capabilities. Select a pin or use the arrows to learn more." autoplay={playing} autoRotate={playing} interval={6000} size={460} action={<a className="globe-reviews-action" href="/why-probiz">Explore our solutions ↗</a>} />
    <button className="globe-pause" aria-pressed={!playing} onClick={() => setPlaying(!playing)}>{playing ? "Pause globe animation" : "Resume globe animation"}</button>
    <p className="globe-demo-note">Illustrative portraits, locations, and ratings for this feature showcase; not customer testimonials.</p>
  </>;
}
const container = document.getElementById("academy-globe-root");
if (container) createRoot(container).render(<HomeGlobe />);
