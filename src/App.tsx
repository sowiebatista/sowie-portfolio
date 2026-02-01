import { LazyMotion, cancelFrame, domAnimation, frame } from "framer-motion";
import Carrousel from "./components/carrousel/Carrousel";
import EventSection from "./components/events/EventSection";
import NavBar from "./components/navbar/NavBar";
import OrientationWarning from "./components/OrientationWarning";
import Presentation from "./components/presentation/Presentation";
import Showcase from "./components/showcase/Showcase";
import SingleShowcase from "./components/single-showcase/SingleShowcase";
import SocialFeed from "./components/social-feed/SocialFeed";
import AnimatedSection from "./components/AnimatedSection";
import ScrollProgress from "./components/ScrollProgress";

import { ReactLenis, type LenisRef } from "lenis/react";
import { useEffect, useRef } from "react";

function App() {
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    function update(data: { timestamp: number }) {
      const time = data.timestamp;
      lenisRef.current?.lenis?.raf(time);
    }

    frame.update(update, true);

    return () => cancelFrame(update);
  }, []);
  return (
    <LazyMotion features={domAnimation}>
      <ReactLenis root options={{ autoRaf: false }} ref={lenisRef} />
      <OrientationWarning>
        <div className="bg-zinc-50 min-h-screen min-w-full font-title">
          <ScrollProgress />
          <NavBar />

          <div className="w-full flex flex-col items-center">
            <img src="./head-deco.svg" className="w-90 mb-4" />

            <AnimatedSection
              id="presentation"
              className="w-full items-center flex flex-col"
              triggerOnce={false}
            >
              <Presentation />
            </AnimatedSection>

            <AnimatedSection
              id="showcase"
              className="w-full"
              delay={0.1}
              triggerOnce={false}
            >
              <Showcase />
            </AnimatedSection>

            <AnimatedSection
              id="social-feed"
              className="w-full"
              delay={0.2}
              triggerOnce={false}
            >
              <SocialFeed />
            </AnimatedSection>
            <AnimatedSection
              id="carrousel"
              className="w-full"
              delay={0.3}
              triggerOnce={false}
            >
              <Carrousel />
            </AnimatedSection>

            <AnimatedSection
              id="single-showcase"
              className="w-full"
              delay={0.4}
              triggerOnce={false}
            >
              <SingleShowcase />
            </AnimatedSection>

            <AnimatedSection
              id="event-section"
              className="w-full"
              delay={0.5}
              triggerOnce={false}
            >
              <EventSection />
            </AnimatedSection>

            <footer
              id="contact"
              className="font-text font-light flex flex-row gap-4 justify-center h-8 items-center my-4"
            >
              <a href="">LinkedIn</a>
              <div className="w-2 h-2 rounded-full bg-primary"> </div>
              <a href="">email@email.com</a>
            </footer>

            <img src="./head-deco.svg" className="w-90 mb-4 rotate-180" />
          </div>
        </div>
      </OrientationWarning>
    </LazyMotion>
  );
}

export default App;
