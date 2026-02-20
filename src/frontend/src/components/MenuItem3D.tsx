import { useRef, useState } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';
import type { MenuItem } from '../data/menuData';

interface MenuItem3DProps {
  item: MenuItem;
  position: [number, number, number];
  onHover: (item: MenuItem | null) => void;
  onClick: (item: MenuItem) => void;
}

export default function MenuItem3D({ item, position, onHover, onClick }: MenuItem3DProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const [active, setActive] = useState(false);

  // Load texture from the item's image
  const texture = useLoader(THREE.TextureLoader, item.image);

  // Animate on hover
  useFrame(() => {
    if (meshRef.current) {
      const targetScale = hovered ? 1.2 : 1;
      meshRef.current.scale.lerp(
        new THREE.Vector3(targetScale, targetScale, targetScale),
        0.1
      );
      
      // Rotate slowly
      meshRef.current.rotation.y += 0.005;
    }
  });

  const handlePointerOver = () => {
    setHovered(true);
    onHover(item);
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = () => {
    setHovered(false);
    onHover(null);
    document.body.style.cursor = 'auto';
  };

  const handleClick = () => {
    setActive(!active);
    onClick(item);
  };

  // Determine geometry based on item type
  const isSweet = ['gulab-jamun', 'rasgulla', 'ras-malai'].includes(item.id);
  
  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
        onClick={handleClick}
      >
        {isSweet ? (
          <sphereGeometry args={[0.8, 32, 32]} />
        ) : (
          <boxGeometry args={[1.5, 1.5, 1.5]} />
        )}
        <meshStandardMaterial
          map={texture}
          emissive={hovered ? '#ff9933' : '#000000'}
          emissiveIntensity={hovered ? 0.3 : 0}
          roughness={0.5}
          metalness={0.2}
        />
      </mesh>
      
      {/* Item name label */}
      <Text
        position={[0, 1.5, 0]}
        fontSize={0.3}
        color={hovered ? '#ff9933' : '#8B4513'}
        anchorX="center"
        anchorY="middle"
        font="/fonts/Lora-Bold.ttf"
        outlineWidth={0.02}
        outlineColor="#ffffff"
      >
        {item.name}
      </Text>
    </group>
  );
}
