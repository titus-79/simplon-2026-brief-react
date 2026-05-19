import { Route, Routes } from 'react-router-dom';
import './App.css'
import Home from './component/templates/Home';
import Download from './component/templates/Download';

function App() {

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/telecharger" element={<Download />} />
    </Routes>

  )
}

export default App
