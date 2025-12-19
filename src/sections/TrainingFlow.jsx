import { useRef, useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import BeeScene from "../components/BeeScene";

gsap.registerPlugin(ScrollTrigger);

export default function TrainingFlow() {
  const progress = useRef(0);

  useEffect(() => {
    ScrollTrigger.create({
      trigger: "#flow",
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        progress.current = self.progress;
      }
    });
  }, []);

  return (
    <section id="flow" style={{ height: "200vh" }}>
      <div style={{ position: "sticky", top: 0, height: "100vh" }}>
        <BeeScene progress={progress} />
      </div>
    </section>
  );
}
