import SideMenu from './components/SideMenu/SideMenu';
import Home from './Pages/Home/Home';
import Ambientes from './Pages/Ambientes/Ambientes';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css'

function App() {
  return (
    <Router>
      <SideMenu />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/Ambientes' element={<Ambientes />} />
      </Routes>
    </Router>
  );
}

export default App;
