import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei';
import { useState } from 'react';
import MenuItem3D from './MenuItem3D';
import Menu3DItemDetails from './Menu3DItemDetails';
import type { MenuItem } from '../data/menuData';

interface Menu3DViewProps {
  items: MenuItem[];
}

export default function Menu3DView({ items }: Menu3DViewProps) {
  const [hoveredItem, setHoveredItem] = useState<MenuItem | null>(null);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  // Arrange items in a circular layout
  const radius = 5;
  const positions: [number, number, number][] = items.map((_, index) => {
    const angle = (index / items.length) * Math.PI * 2;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    return [x, 0, z];
  });

  const handleItemClick = (item: MenuItem) => {
    setSelectedItem(item);
  };

  const handleItemHover = (item: MenuItem | null) => {
    if (!selectedItem) {
      setHoveredItem(item);
    }
  };

  return (
    <div className="relative w-full h-[600px] rounded-xl overflow-hidden border-2 border-gold/30 shadow-warm">
      <Canvas>
        {/* Camera setup */}
        <PerspectiveCamera makeDefault position={[0, 5, 10]} fov={60} />
        
        {/* Lighting with warm Indian-inspired colors */}
        <ambientLight intensity={0.5} color="#fff5e6" />
        <directionalLight
          position={[5, 5, 5]}
          intensity={1}
          color="#ff9933"
          castShadow
        />
        <directionalLight
          position={[-5, 3, -5]}
          intensity={0.5}
          color="#daa520"
        />
        <pointLight position={[0, 10, 0]} intensity={0.8} color="#ffd700" />
        
        {/* Environment for reflections */}
        <Environment preset="sunset" />
        
        {/* 3D Menu Items */}
        {items.map((item, index) => (
          <MenuItem3D
            key={item.id}
            item={item}
            position={positions[index]}
            onHover={handleItemHover}
            onClick={handleItemClick}
          />
        ))}
        
        {/* Ground plane with warm gradient */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]} receiveShadow>
          <planeGeometry args={[20, 20]} />
          <meshStandardMaterial
            color="#f5e6d3"
            roughness={0.8}
            metalness={0.1}
          />
        </mesh>
        
        {/* Interactive camera controls */}
        <OrbitControls
          enableDamping
          dampingFactor={0.05}
          minDistance={5}
          maxDistance={15}
          maxPolarAngle={Math.PI / 2}
          autoRotate
          autoRotateSpeed={0.5}
        />
      </Canvas>
      
      {/* Item details overlay */}
      <Menu3DItemDetails item={selectedItem || hoveredItem} />
      
      {/* Instructions overlay */}
      <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm px-4 py-2 rounded-lg border border-gold/30 text-sm font-body text-muted-foreground">
        <p>🖱️ Drag to rotate • Scroll to zoom • Click items for details</p>
      </div>
    </div>
  );
}
