import * as THREE from 'three';
import { useNavigate } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import { Sparkles, Shadow, Billboard, OrbitControls, Text } from '@react-three/drei'; // OrbitControls incluido
import { LayerMaterial, Depth } from 'lamina';
import NeuralConnections from './connections/NeuronalConnections';

// Este es el componente que llamarás desde App.jsx
export default function Sphere() {
  return (
    <Canvas camera={{ position: [0, 0, 15], fov: 30, near: 0.01 }} style={{ height: '100vh', width: '100%' }}>
      <hemisphereLight intensity={0.5} color="white" groundColor="black" />
      
      {/* Esferas con diferentes configuraciones */}
      <SphereItem color="white" amount={50} emissive="black" glow="lightgreen" position={[0, 0, 0]} />
      
      <OrbitControls 
        autoRotate 
        autoRotateSpeed={0.85} 
        zoomSpeed={0.75} 
        minPolarAngle={Math.PI / 2.5} 
        maxPolarAngle={Math.PI / 2.55} 
      />
    </Canvas>
  );
}

// Componente interno para la esfera
const SphereItem = ({ size = 1, amount = 50, color = 'white', emissive, glow, ...props }) => {
  const navigate = useNavigate(); // Añade el hook de navegación

  const handleClick = () => {
    navigate('/Chat'); // Función para navegar a la ruta Chat
  };

  return (
    <mesh {...props}>
      {/* Esfera con puntos */}
      <points>
        <sphereGeometry args={[size, 64, 64]} />
        <meshPhysicalMaterial 
          roughness={0} 
          color={color} 
          emissive={emissive || color} 
          envMapIntensity={0.2}
          transparent
          opacity={0.8}
        />
        <pointsMaterial 
          color={color} 
          size={0.02}
          sizeAttenuation={true}
          transparent 
          opacity={0.8}
        />
      </points>
      
      {/* Texto IA dentro de la esfera - AHORA CLICKEABLE */}
      <Text
        fontSize={size * 0.6}
        color="#3100A5"
        anchorX="center"
        anchorY="middle"
        position={[0, 0, 0]}
        outlineWidth={0.05}
        outlineColor="white"
        material-toneMapped={false}
        onClick={handleClick} // Añade el evento onClick
        style={{ cursor: 'pointer' }} // Cambia el cursor al pasar sobre el texto
      >
        IA
      </Text>
      
      {/* Ramificaciones */}
      <NeuralConnections 
        count={25}
        radius={size * 2.2}
        color="#00ffaa"
        nodeSize={0.08}
        lineOpacity={0.25}
      />
      
      {/* Efectos existentes */}
      <Glow scale={size * 1.2} near={-25} color={glow || emissive || color} />
      <Sparkles count={amount} scale={size * 2} size={6} speed={0.4} />
      <Shadow rotation={[-Math.PI / 2, 0, 0]} scale={size * 1.5} position={[0, -size, 0]} color="black" opacity={1} />
    </mesh>
  );
};

// Componente Glow
const Glow = ({ color, scale = 0.5, near = -2, far = 1.4 }) => (
  <Billboard>
    <mesh>
      <circleGeometry args={[1 * scale, 32]} />
      <LayerMaterial
        transparent
        depthWrite={false}
        blending={THREE.CustomBlending}
        blendEquation={THREE.AddEquation}
        blendSrc={THREE.SrcAlphaFactor}
        blendDst={THREE.DstAlphaFactor}
      >
        <Depth colorA={color} colorB="black" alpha={1} mode="normal" near={near * scale} far={far * scale} origin={[0, 0, 0]} />
        <Depth colorA={color} colorB="black" alpha={0.5} mode="add" near={-40 * scale} far={far * 1.2 * scale} origin={[0, 0, 0]} />
        <Depth colorA={color} colorB="black" alpha={1} mode="add" near={-10 * scale} far={far * 0.68 * scale} origin={[0, 0, 0]} />
      </LayerMaterial>
    </mesh>
  </Billboard>
);