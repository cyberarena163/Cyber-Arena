import { MotionConfig } from "motion/react";
import { ChalkDefs } from "./landing/chalk";
import { Closing } from "./landing/Closing";
import { Hero } from "./landing/Hero";
import { HowItWorks } from "./landing/HowItWorks";
import { Nav } from "./landing/Nav";
import { Safety } from "./landing/Safety";
import { ease } from "./lib/motion";

export default function App() {
  return (
    <MotionConfig reducedMotion="user" transition={{ ease, duration: 0.18 }}>
      <ChalkDefs />
      <Nav />
      <main>
        <Hero />
        <HowItWorks />
        <Safety />
      </main>
      <Closing />
    </MotionConfig>
  );
}
