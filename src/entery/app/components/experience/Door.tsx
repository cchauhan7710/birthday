import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef, useState } from "react";
import * as THREE from 'three';

export default function Door() {
  const doorGroupRef = useRef<THREE.Group>(null);
  const [isOpen, setIsOpen] = useState(false);

  useFrame((state, delta) => {
    if (doorGroupRef.current) {
      const targetRotation = isOpen ? -Math.PI / 1.5 : 0;
      doorGroupRef.current.rotation.y = THREE.MathUtils.damp(doorGroupRef.current.rotation.y, targetRotation, 4, delta);
    }
  });

  return (
    <group position={[0, -2, 0]} onClick={(e) => {
      e.stopPropagation();
      setIsOpen(!isOpen);
    }}>
      {/* Outer Door Frame (Glowing) */}
      <mesh position={[0, 2.5, -0.2]}>
        <boxGeometry args={[4.4, 5.4, 0.4]} />
        <meshStandardMaterial 
          color="#222" 
          roughness={0.5} 
          metalness={0.8}
          emissive="#ffffff"
          emissiveIntensity={0.1}
        />
      </mesh>

      {/* Frame Interior Glow */}
      <mesh position={[0, 2.5, -0.21]}>
        <boxGeometry args={[4.1, 5.1, 0.05]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.3} />
      </mesh>
      
      {/* Black background behind door */}
      <mesh position={[0, 2.5, -0.3]}>
        <boxGeometry args={[4, 5, 0.2]} />
        <meshBasicMaterial color="#000" />
      </mesh>

      {/* Single Door Pivot Group */}
      <group position={[-2, 0, 0]} ref={doorGroupRef}>
        <group position={[2, 0, 0]}>
          {/* Large Single Door Panel */}
          <RoundedBox args={[4, 5, 0.15]} radius={0.05} smoothness={4} receiveShadow castShadow position={[0, 2.5, 0]}>
            <meshPhysicalMaterial 
              color="#dce1e8" 
              roughness={0.2} 
              metalness={0.6}
              transmission={0.3}
              thickness={1}
              ior={1.5}
            />
          </RoundedBox>

          {/* Door Handle */}
          <group position={[1.6, 2.5, 0.1]}>
            <mesh castShadow>
              <boxGeometry args={[0.1, 0.6, 0.15]} />
              <meshStandardMaterial color="#ffffff" metalness={1} roughness={0.1} />
            </mesh>
            <mesh position={[0, 0, 0.08]}>
              <sphereGeometry args={[0.08, 16, 16]} />
              <meshStandardMaterial color="#ffffff" metalness={1} roughness={0.1} />
            </mesh>
          </group>

          {/* Decorative Panel Lines */}
          <mesh position={[0, 2.5, 0.08]}>
            <boxGeometry args={[3.6, 4.6, 0.01]} />
            <meshStandardMaterial color="#000" transparent opacity={0.1} wireframe />
          </mesh>
        </group>
      </group>
      
      {/* Light coming from inside the door */}
      {isOpen && (
        <group>
          <pointLight position={[0, 2, -1.5]} intensity={80} color="#ffffff" distance={15} />
          <SpotLight 
            position={[0, 4, -2]} 
            target-position={[0, 0, 5]} 
            angle={0.6} 
            penumbra={1} 
            intensity={40} 
            distance={20} 
            color="#ffffff"
          />
        </group>
      )}
    </group>
  );
}

// Sub-components to keep dependencies clean
function SpotLight(props: any) {
  return <spotLight castShadow {...props} />;
}
