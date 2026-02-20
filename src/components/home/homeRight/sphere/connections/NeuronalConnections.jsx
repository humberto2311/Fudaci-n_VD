import { useMemo } from 'react';
import * as THREE from 'three';

const NeuralConnections = ({ 
  count = 30,           // Número de nodos (puntos)
  radius = 2.5,         // Radio de la esfera de conexiones
  nodeSize = 0.08,      // Tamaño de los puntos
  lineOpacity = 0.2,    // Opacidad de las líneas
  color = "#00ff88"     // Color de las conexiones
}) => {
  
  // useMemo calcula esto solo cuando cambian count o radius
  const { nodes, edges } = useMemo(() => {
    // Array para guardar los puntos
    const points = [];
    
    // 1. GENERAR PUNTOS ALEATORIOS EN UNA ESFERA
    for (let i = 0; i < count; i++) {
      // Ángulos aleatorios para distribución uniforme en esfera
      const theta = Math.random() * Math.PI * 2;        // Ángulo horizontal (0 a 2PI)
      const phi = Math.acos(2 * Math.random() - 1);     // Ángulo vertical (0 a PI)
      
      // Convertir coordenadas esféricas a cartesianas (x, y, z)
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);
      
      // Guardar el punto
      points.push(new THREE.Vector3(x, y, z));
    }
    
    // 2. CREAR CONEXIONES ENTRE PUNTOS CERCANOS
    const edges = [];
    const maxDistance = radius * 1.2; // Distancia máxima para conectar
    
    // Comparar cada punto con todos los demás
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        // Calcular distancia entre dos puntos
        const distance = points[i].distanceTo(points[j]);
        
        // Si están cerca, crear una conexión
        if (distance < maxDistance) {
          edges.push({
            start: points[i],
            end: points[j]
          });
        }
      }
    }
    
    return { nodes: points, edges };
  }, [count, radius]); // Dependencias del useMemo

  return (
    <group>
      {/* DIBUJAR LOS NODOS (PUNTOS) */}
      {nodes.map((position, index) => (
        <mesh 
          key={`node-${index}`} 
          position={position}
        >
          {/* Geometría de la esfera (el punto) */}
          <sphereGeometry args={[nodeSize, 8, 8]} />
          
          {/* Material del punto (brillante) */}
          <meshStandardMaterial 
            color={color}
            emissive={color}
            emissiveIntensity={0.8}
          />
        </mesh>
      ))}
      
      {/* DIBUJAR LAS CONEXIONES (LÍNEAS) */}
      {edges.map((edge, index) => {
        // Crear una geometría con dos puntos (inicio y fin)
        const points = [edge.start, edge.end];
        const geometry = new THREE.BufferGeometry().setFromPoints(points);
        
        return (
          <line 
            key={`edge-${index}`} 
            geometry={geometry}
          >
            {/* Material de la línea */}
            <lineBasicMaterial 
              color={color}
              opacity={lineOpacity}
              transparent
            />
          </line>
        );
      })}
    </group>
  );
};

export default NeuralConnections;