// components/MiNuevoComponente.jsx
import React, { useEffect, useRef } from 'react';
import { splitText, animate, stagger } from 'animejs';
import './Fundacionvd.css';

const Logo = () => {
  const textContainerRef = useRef(null);
  const animationCompletedRef = useRef(false); // Para evitar re-animaciones

  useEffect(() => {
    // Asegurarse de que el contenedor existe y no se ha animado ya
    if (!textContainerRef.current || animationCompletedRef.current) return;

    // Pequeño retraso para asegurar que el DOM está listo
    const timer = setTimeout(() => {
      // Seleccionar los elementos de texto dentro del contenedor
      const h2Element = textContainerRef.current.querySelector('h2');
      const pElement = textContainerRef.current.querySelector('p');

      // Animar cada elemento por separado (UNA SOLA VEZ)
      const animations = [];

      if (h2Element) {
        // Asegurar que el elemento tiene overflow hidden
        h2Element.style.overflow = 'hidden';
        
        const h2Animation = splitText(h2Element, {
          lines: { wrap: 'clip' },
        }).addEffect(({ lines }) => 
          animate(lines, {
            y: [
              { to: ['100%', '0%'] }
              // Eliminamos la segunda animación y el loop
            ],
            duration: 1000, // Un poco más lento para que se aprecie mejor
            ease: 'out(3)',
            delay: stagger(100, { from: 'start' }), // Las líneas aparecen de arriba a abajo
            loop: false, // Sin loop
          })
        );
        animations.push(h2Animation);
      }

      if (pElement) {
        // Asegurar que el elemento tiene overflow hidden
        pElement.style.overflow = 'hidden';
        
        const pAnimation = splitText(pElement, {
          lines: { wrap: 'clip' },
        }).addEffect(({ lines }) => 
          animate(lines, {
            y: [
              { to: ['100%', '0%'] }
              // Eliminamos la segunda animación y el loop
            ],
            duration: 1000,
            ease: 'out(3)',
            delay: stagger(100, { from: 'start' }), // Las líneas aparecen secuencialmente
            loop: false, // Sin loop
          })
        );
        animations.push(pAnimation);
      }

      // Marcar como completada
      animationCompletedRef.current = true;

      // Cleanup si el componente se desmonta durante la animación
      return () => {
        animations.forEach(animation => {
          if (animation && animation.kill) {
            animation.kill();
          }
        });
      };
    }, 100); // Pequeño retraso para asegurar montaje

    return () => clearTimeout(timer);
  }, []); // Dependencias vacías = solo al montar

  return (
    <div className="mi-componente">
      <div className="circulo">
        <div className="cross"></div>
      </div>
      <div ref={textContainerRef} className="texto-container">
        <h2>Fundación</h2>
        <p>virtud y desarrollo</p>
      </div>
    </div>
  );
};

export default Logo;