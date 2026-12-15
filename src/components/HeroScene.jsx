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
      [state.mouse.x / 10, 0.9 + state.mouse.y / 10, 2.65],
      0.5,
      delta
    );
  });
}

const HeroScene = ({
  isVisible = true,
  isMobile = false,
  scrollProgressRef,
}) => {
  return (
    <Canvas
      camera={{ position: [0, 0.9, 2.65] }}
      dpr={[1, 1.5]}
      frameloop={isVisible ? "always" : "never"}
    >
      <Suspense fallback={<Loader />}>
        <Float>
          <Astronaut
            scale={isMobile ? 0.32 : 0.48}
            position={isMobile ? [0, -1.65, 0] : [1.35, -1.2, 0]}
            scrollProgressRef={scrollProgressRef}
          />
        </Float>
        <Rig />
      </Suspense>
    </Canvas>
  );
};

export default HeroScene;
