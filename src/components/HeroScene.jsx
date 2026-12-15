import { Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { easing } from "maath";
import { Astronaut } from "./Astronaut";
import Loader from "./Loader";

function Rig() {
  return useFrame((state, delta) => {
    easing.damp3(
      state.camera.position,
      [state.mouse.x / 10, 1 + state.mouse.y / 10, 3],
      0.5,
      delta
    );
  });
}

const HeroScene = ({ isVisible = true, scrollProgressRef }) => {
  return (
    <Canvas
      camera={{ position: [0, 1, 3] }}
      dpr={[1, 1.5]}
      frameloop={isVisible ? "always" : "never"}
    >
      <Suspense fallback={<Loader />}>
        <Float>
          <Astronaut scrollProgressRef={scrollProgressRef} />
        </Float>
        <Rig />
      </Suspense>
    </Canvas>
  );
};

export default HeroScene;
