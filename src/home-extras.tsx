import { createRoot } from "react-dom/client";
import { PlatformStack } from "./platform-stack";
import "./home-extras.css";

function HomeExtras() {
  return <section className="home-clublife" aria-label="Platform capabilities"><PlatformStack /></section>;
}
const container = document.getElementById("academy-home-extras-root");
if (container) createRoot(container).render(<HomeExtras />);
