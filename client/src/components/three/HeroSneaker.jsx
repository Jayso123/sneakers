import { useRef, useState, useEffect, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float, Environment, ContactShadows, useGLTF } from '@react-three/drei';
import * as THREE from 'three';



const RealisticSneaker = ({ isHovered }) => {
  const { scene } = useGLTF('/textured.glb');
  
  const copiedScene = useMemo(() => scene.clone(), [scene]);

  useEffect(() => {
    copiedScene.traverse((obj) => {
      if (obj.isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
      }
    });
  }, [copiedScene]);

  // Adjust scale and position based on the new model's origin bounds
  // Keeping constant scale for a cleaner look
  return <primitive object={copiedScene} scale={1.5} position={[0, -0.2, 0]} rotation={[0.2, Math.PI / 3, 0]} />;
};

const HeroSneaker = ({ isHovered = false }) => {
  const groupRef = useRef();
  const { mouse } = useThree();
  
  const [rotationVelocity, setRotationVelocity] = useState({ x: 0, y: 0.005 });
  const [isDragging, setIsDragging] = useState(false);
  const previousMouse = useRef({ x: 0, y: 0 });

  // Handle Drag / Inertia
  useEffect(() => {
    const handlePointerDown = (e) => {
      setIsDragging(true);
      previousMouse.current = { x: e.clientX, y: e.clientY };
    };
    const handlePointerUp = () => {
      setIsDragging(false);
    };
    const handlePointerMove = (e) => {
      if (isDragging) {
        const deltaX = e.clientX - previousMouse.current.x;
        const deltaY = e.clientY - previousMouse.current.y;
        
        setRotationVelocity({ x: deltaY * 0.0005, y: deltaX * 0.0005 });
        
        if (groupRef.current) {
          groupRef.current.rotation.y += deltaX * 0.01;
          groupRef.current.rotation.x += deltaY * 0.01;
        }
        previousMouse.current = { x: e.clientX, y: e.clientY };
      }
    };

    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointermove', handlePointerMove);

    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, [isDragging]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    if (!isDragging) {
      groupRef.current.rotation.y += rotationVelocity.y;
      groupRef.current.rotation.x += rotationVelocity.x;

      setRotationVelocity({
        x: THREE.MathUtils.lerp(rotationVelocity.x, 0, 0.05),
        y: THREE.MathUtils.lerp(rotationVelocity.y, 0.005, 0.05),
      });
      
      if (isHovered) {
        const targetRotX = mouse.y * 0.2;
        const targetRotY = mouse.x * 0.2 + groupRef.current.rotation.y;
        groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.1);
      }
    }
  });

  return (
    <>
      <Environment preset="city" />
      
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 10, 5]} intensity={1.5} color="white" castShadow />
      <directionalLight position={[-5, 5, -5]} intensity={0.8} color="#e6f2ff" />
      <pointLight position={[0, 4, 2]} intensity={0.5} color="white" />

      <Float speed={1.5} rotationIntensity={isHovered ? 0.4 : 0.2} floatIntensity={0.5}>
        <group ref={groupRef}>
          <RealisticSneaker isHovered={isHovered} />
        </group>
      </Float>
      
      <ContactShadows opacity={0.6} scale={10} blur={2.5} far={10} resolution={256} color="#000000" position={[0, -2, 0]} />
    </>
  );
};

// Preload the model
useGLTF.preload('/textured.glb');

export default HeroSneaker;
