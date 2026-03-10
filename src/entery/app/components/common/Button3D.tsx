import { Text, RoundedBox } from "@react-three/drei";
import { useState } from "react";
import * as THREE from "three";

export default function Button3D({ text, position, rotation, onClick }: { text: string, position?: THREE.Vector3 | [number, number, number], rotation?: THREE.Euler | [number, number, number], onClick?: () => void }) {
  const [hovered, setHovered] = useState(false);

  return (
    <group 
      position={position} 
      rotation={rotation} 
      onClick={onClick}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      scale={hovered ? 1.05 : 1}
    >
      {/* Main glass body */}
      <RoundedBox args={[3.2, 1, 0.1]} radius={0.15} smoothness={4} receiveShadow castShadow>
        <meshPhysicalMaterial 
          color="#ffffff" 
          transparent 
          opacity={0.2} 
          roughness={0.05} 
          metalness={0.8}
          transmission={0.95}
          thickness={1}
          envMapIntensity={2}
        />
      </RoundedBox>
      
      {/* Premium Glow Border (Solid) */}
      <RoundedBox args={[3.25, 1.05, 0.05]} radius={0.16} smoothness={4} position={[0, 0, -0.02]}>
        <meshStandardMaterial 
          color="#ffffff" 
          emissive="#ffffff" 
          emissiveIntensity={hovered ? 2 : 0.5} 
          transparent 
          opacity={0.4} 
        />
      </RoundedBox>

      {/* Text */}
      <Text 
        position={[0, 0, 0.06]} 
        fontSize={0.35} 
        color="white" 
        font="./soria-font.ttf" 
        anchorX="center" 
        anchorY="middle" 
        letterSpacing={0.15}
      >
        {text}
      </Text>
    </group>
  );
}
