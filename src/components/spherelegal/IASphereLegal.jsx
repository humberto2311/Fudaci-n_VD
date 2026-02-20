// IASphereLegal.jsx
import React, { useEffect, useRef } from 'react';
import './IASphereLegal.css';

const IASphereLegal = () => {
  const sphereRef = useRef(null);
  const sceneRef = useRef(null);
  const particlesRef = useRef([]);

  useEffect(() => {
    let frameId;
    let rotation = 0;

    // Crear partículas 3D que orbitan alrededor de la esfera
    const createParticles = () => {
      const container = document.querySelector('.particles-container-3d');
      if (!container) return;

      container.innerHTML = '';
      particlesRef.current = [];

      // Crear 60 partículas en órbita
      for (let i = 0; i < 60; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle-3d';
        
        // Distribución esférica
        const phi = (i / 60) * Math.PI * 2; // Ángulo horizontal
        const theta = Math.acos(2 * Math.random() - 1); // Ángulo vertical aleatorio
        const radius = 180; // Radio de la órbita
        
        // Coordenadas esféricas a cartesianas
        const x = Math.sin(theta) * Math.cos(phi) * radius;
        const y = Math.sin(theta) * Math.sin(phi) * radius;
        const z = Math.cos(theta) * radius;
        
        particle.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${y}px, ${z}px)`;
        particle.style.animationDelay = `${i * 0.05}s`;
        particle.textContent = 'AI';
        
        // Guardar datos para animación orbital
        particlesRef.current.push({
          element: particle,
          phi,
          theta,
          radius,
          speed: 0.002 + Math.random() * 0.003
        });
        
        container.appendChild(particle);
      }
    };

    // Animación de la esfera
    const animateSphere = () => {
      if (sphereRef.current) {
        rotation += 0.003;
        sphereRef.current.style.transform = `rotateY(${rotation * 57.3}deg) rotateX(15deg)`;
      }
      frameId = requestAnimationFrame(animateSphere);
    };

    // Animación orbital de partículas
    const animateParticles = () => {
      particlesRef.current.forEach(p => {
        p.phi += p.speed;
        
        const x = Math.sin(p.theta) * Math.cos(p.phi) * p.radius;
        const y = Math.sin(p.theta) * Math.sin(p.phi) * p.radius;
        const z = Math.cos(p.theta) * p.radius;
        
        p.element.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${y}px, ${z}px)`;
      });
    };

    // Efecto de mouse para profundidad 3D
    const handleMouseMove = (e) => {
      const x = (window.innerWidth / 2 - e.clientX) / 40;
      const y = (window.innerHeight / 2 - e.clientY) / 40;
      if (sceneRef.current) {
        sceneRef.current.style.transform = `rotateY(${x}deg) rotateX(${-y}deg)`;
      }
    };

    createParticles();
    animateSphere();
    
    const particleAnimation = setInterval(animateParticles, 16);
    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      cancelAnimationFrame(frameId);
      clearInterval(particleAnimation);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="container-ia">
      <div className="scene-3d" ref={sceneRef}>
        {/* Esfera 3D con segmentos */}
        <div className="sphere-3d" ref={sphereRef}>
          {/* Meridianos */}
          {[...Array(12)].map((_, i) => (
            <div 
              key={`meridian-${i}`}
              className="meridian"
              style={{ transform: `rotateY(${i * 30}deg)` }}
            />
          ))}
          
          {/* Paralelos */}
          {[...Array(6)].map((_, i) => (
            <div 
              key={`parallel-${i}`}
              className="parallel"
              style={{ transform: `rotateX(${i * 30 - 75}deg)` }}
            />
          ))}
          
          {/* Núcleo brillante */}
          <div className="sphere-core">
            <span className="ia-text-3d">IA</span>
          </div>
        </div>
        
        {/* Partículas orbitales */}
        <div className="particles-container-3d"></div>
        
        {/* Anillos orbitales */}
        <div className="orbit-ring ring-1"></div>
        <div className="orbit-ring ring-2"></div>
      </div>
      <div className="caption-3d">Eje Tecnológico - Marco Legal</div>
    </div>
  );
};

export default IASphereLegal;