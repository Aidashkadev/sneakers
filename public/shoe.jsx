import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, ContactShadows, useGLTF } from '@react-three/drei';

function Shoe({ modelUrl }) {
  const { scene } = useGLTF(modelUrl);

  return (
    <Canvas camera={{ position: [0, 0.5, 3], fov: 45 }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1.5} />

      <primitive object={scene} scale={2.5} />

      <OrbitControls
        enablePan={false}
        minDistance={1.5}
        maxDistance={5}
      />

      <Environment preset="city" />
      <ContactShadows />
    </Canvas>
  );
}

export default Shoe;