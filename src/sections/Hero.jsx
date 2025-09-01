import Herotext from '../components/Herotext';
import ParallaxBackground from '../components/ParallaxBackground';
import { Astronaut } from '../components/Astronaut';
import { OrbitControls, Float } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { useMediaQuery } from 'react-responsive';
import { easing } from 'maath';
import { Suspense } from 'react';
import Loader from '../components/Loader';

const Hero = () => {
  const isMobile = useMediaQuery({ maxWidth: 853 });

  return (
    <section className="relative flex items-start justify-center md:items-start md:justify-start min-h-screen overflow-hidden c-space">
      <Herotext />
      <ParallaxBackground />

      <figure className="absolute inset-0 w-full h-full">
        <Canvas camera={{ position: [0, 1, 3] }}>
          {/* Lights */}
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, 5, 5]} intensity={1} />

          <Suspense fallback={<Loader />}>
            {/* Floating Astronaut */}
            <Float speed={2} rotationIntensity={1} floatIntensity={1.5}>
              <Astronaut
                scale={isMobile ? 0.23 : 0.4}
                position={isMobile ? [0, -1.3, 0] : [0, -2, 0]} // slightly adjusted for mobile
              />
            </Float>

            {/* Smooth Camera Rig */}
            <Rig />
          </Suspense>

          {/* Orbit Controls */}
          <OrbitControls enableZoom={false} enablePan={false} />
        </Canvas>
      </figure>
    </section>
  );
};

// Camera Rig to follow mouse
function Rig() {
  useFrame((state, delta) => {
    easing.damp3(
      state.camera.position,
      [state.mouse.x / 10, 1 + state.mouse.y / 10, 3],
      0.5,
      delta
    );
  });
  return null;
}

export default Hero;
