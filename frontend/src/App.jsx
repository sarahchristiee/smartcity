import SideMenu from './components/SideMenu/SideMenu';
import Login from './Pages/Login/Login';
import Home from './Pages/Home/Home';
import Ambientes from './Pages/Ambientes/Ambientes';
import Sensores from './Pages/Sensores/Sensores';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css'

function App() {
  return (
    <Router>
      <SideMenu />
      <Routes>
        <Route path='/Login' element={<Login />} />
        <Route path='/' element={<Home />} />
        <Route path='/Ambientes' element={<Ambientes />} />
        <Route path='/Sensores' element={<Sensores />} />
      </Routes>
    </Router>
  );
}

export default App;
