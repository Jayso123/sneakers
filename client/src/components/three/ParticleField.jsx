import { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const ParticleField = ({ count = 700 }) => {
  const mesh = useRef();
  const { mouse } = useThree();

  const particles = useMemo(() => {
    const temp = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const speeds = new Float32Array(count);
    
    // Palette: Purple (#7C3AED), Blue (#3B82F6), White (#F8FAFC), Pink (#EC4899)
    const colorPalette = [
      new THREE.Color('#7C3AED'),
      new THREE.Color('#3B82F6'),
      new THREE.Color('#F8FAFC'),
      new THREE.Color('#EC4899')
    ];

    for (let i = 0; i < count; i++) {
      // Random position in a sphere roughly
      const r = 8 * Math.cbrt(Math.random());
      const theta = Math.random() * 2 * Math.PI;
      const phi = Math.acos(2 * Math.random() - 1);
      
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = (Math.random() - 0.5) * 10; // distribute vertically
      const z = r * Math.sin(phi) * Math.sin(theta);

      temp[i * 3] = x;
      temp[i * 3 + 1] = y;
      temp[i * 3 + 2] = z;

      // Random color from palette
      const c = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;

      // Random speed modifier
      speeds[i] = 0.001 + Math.random() * 0.002;
    }
    return { positions: temp, colors, speeds };
  }, [count]);

  useFrame(() => {
    if (!mesh.current) return;
    
    // Drift particles up
    const positions = mesh.current.geometry.attributes.position.array;
    for (let i = 0; i < count; i++) {
      positions[i * 3 + 1] += particles.speeds[i];
      // reset if too high
      if (positions[i * 3 + 1] > 5) {
        positions[i * 3 + 1] = -5;
      }
    }
    mesh.current.geometry.attributes.position.needsUpdate = true;
    
    // Mouse parallax
    mesh.current.rotation.x = THREE.MathUtils.lerp(mesh.current.rotation.x, (mouse.y * 0.1), 0.05);
    mesh.current.rotation.y = THREE.MathUtils.lerp(mesh.current.rotation.y, (mouse.x * 0.1), 0.05);
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={particles.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={particles.colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        vertexColors
        transparent
        opacity={0.6}
        sizeAttenuation={true}
        depthWrite={false}
      />
    </points>
  );
};

export default ParticleField;
