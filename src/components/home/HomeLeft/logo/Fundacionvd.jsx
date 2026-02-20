// components/MiNuevoComponente.jsx
import './Fundacionvd.css';

const Logo = () => {
  return (
    <div className="mi-componente">
      <div className="circulo">
        <div className="cross"></div>
      </div>
     <div className="texto-container"> {/* Agrega este contenedor */}
        <h2>Fundación</h2>
        <p>virtud y desarrollo</p>
      </div>
    </div>
  );
};

export default Logo;