import CompactRight from "./homeRight/CompactRight";
import "./Home.css";
import Logo from "./HomeLeft/logo/Fundacionvd";

export default function Home() {
  return (
    <div className="home-page-wrapper">
      {/* Lado izquierdo (puedes poner tu texto aquí) */}
      <div className="left-side-content">
        <Logo />
      </div>

      {/* Lado derecho con el fondo negro inclinado */}
      <div className="diagonal-container">
        <CompactRight />
      </div>
    </div>
  );
}