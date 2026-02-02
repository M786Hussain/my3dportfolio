import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";

const EarthModel = () => {
  let earth;
  try {
    earth = useGLTF("./planet/scene.gltf"); // try loading model
  } catch (error) {
    console.warn("GLTF model failed to load:", error);
  }

  return (
    <>
      {earth ? (
        <primitive object={earth.scene} />
      ) : (
        <mesh>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial color="gray" />
        </mesh>
      )}
    </>
  );
};

const Earth = () => {
  return (
    <Canvas>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} />
      <Suspense fallback={null}>
        <EarthModel />
      </Suspense>
    </Canvas>
  );
};

export default Earth;
