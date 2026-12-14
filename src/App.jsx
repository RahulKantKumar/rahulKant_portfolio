import { useEffect } from "react";
import IntroScene from "./pages/IntroScene.jsx";
import SelectedWork from "./pages/SelectedWork.jsx";
import Architecture from "./pages/Architecture.jsx";
import PersonalProjects from "./pages/PersonalProjects.jsx";
import Skills from "./pages/Skills.jsx";
import AboutContact from "./pages/AboutContact.jsx";
import portfolioInit from "./legacy/portfolio.js?raw";
import retailCarouselInit from "./legacy/retail-carousel.js?raw";
import "./styles/main.scss";

/**
 * Keep the original page scripts running after their DOM has been mounted.
 * They power the pinned hero, project content, scroll scenes and carousel.
 */
function runClassicScript(source, id) {
  if (document.querySelector(`script[data-portfolio-init="${id}"]`)) return;
  const script = document.createElement("script");
  script.dataset.portfolioInit = id;
  script.textContent = source;
  document.body.appendChild(script);
}

export default function App() {
  useEffect(() => {
    runClassicScript(portfolioInit, "main");
    runClassicScript(retailCarouselInit, "retail-carousel");
  }, []);

  return (
    <div id="root-content">
      <IntroScene />
      <SelectedWork />
      <Architecture />
      <PersonalProjects />
      <Skills />
      <AboutContact />
    </div>
  );
}
