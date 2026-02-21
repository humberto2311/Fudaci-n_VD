import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Routes, Route } from 'react-router-dom';
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import Home from './components/home/Home';
import ChatIA from './components/home/chatAI/ChatIA';
function App() {
  const [count, setCount] = useState(0)

  return (
   <div className="App">
    
       {/* Aquí iría tu menú de navegación */}
      <Routes>
        <Route path="/" element={<Home />} />
         <Route path="/Chat" element={<ChatIA />} />
      </Routes>
    </div>
  );
}

export default App
