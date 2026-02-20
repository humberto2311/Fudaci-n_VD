import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
//import Logo from './components/logo/Fundacionvd'
//import CompactRight from './components/home/homeRight/CompactRight'
//import IASphereLegal from './components/spherelegal/IASphereLegal';
import Home from './components/home/Home';
function App() {
  const [count, setCount] = useState(0)

  return (
   <div className="App">
    
    <Home/>
      
    </div>
  );
}

export default App
