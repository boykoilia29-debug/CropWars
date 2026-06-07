import { Canvas } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';

const Crystal = ({ position, color }: { position: [number, number, number]; color: string }) => (
  <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
    <mesh position={position}>
      <icosahedronGeometry args={0.6, 1} />
      <MeshDistortMaterial color={color} distort={0.3} speed={2} />
    </mesh>
  </Float>
);

const Scene = () => (
  <>
    <ambientLight intensity={0.5} />
    <directionalLight position={[0, 5, 5]} intensity={1} />
    <Crystal position={[-2, 1, -2]} color="#FFD700" />
    <Crystal position={[2, -0.5, -1]} color="#4CAF50" />
    <Crystal position={[-0.5, -1.5, 1]} color="#FF5252" />
  </>
);

export const FloatingCrystals = () => (
  <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
      <Scene />
    </Canvas>
  </div>
);