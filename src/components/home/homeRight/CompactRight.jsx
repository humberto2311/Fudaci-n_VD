import Sphere  from "./sphere/Sphere"; 
import Navbar from "./navbar/Navb";
import "./CompactRight.css";
export default function CompactRight() {
  return (
    <div className="compact-right">
     <Navbar />
      <Sphere />
    </div>
  );
}