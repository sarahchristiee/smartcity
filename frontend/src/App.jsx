import React, { useState } from 'react';
import SideMenu from './components/SideMenu/SideMenu';
import Login from './Pages/Login/Login';
import Home from './Pages/Home/Home';
import Ambientes from './Pages/Ambientes/Ambientes';
import Sensores from './Pages/Sensores/Sensores';
import PrivateRoute from './components/PrivateRoute/PrivateRoute';
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import './App.css';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  // guada os path pra depois dizes quais pag não mostrar o sidebar
  const isLoginPage = location.pathname === '/Login' && '/ ';

  return (
    <div className={`appWrapper ${isMenuOpen ? "menuOpen" : ""}`}>
      {!isLoginPage && <SideMenu isOpen={isMenuOpen} setIsOpen={setIsMenuOpen} />}
      
      <div className="contentWrapper">
        <Routes>
          <Route path='/Login' element={<Login />} />
          <Route path='/' element={<Login />} />
          <Route path='/Home' element={
            <PrivateRoute>
              <Home />
            </PrivateRoute>
          } />
          <Route path='/Ambientes' element={
            <PrivateRoute>
              <Ambientes />
            </PrivateRoute>
          } />
          <Route path='/Sensores' element={
            <PrivateRoute>
              <Sensores />
            </PrivateRoute>
          } />
        </Routes>
      </div>
    </div>
  );
}


const AppWithRouter = () => (
  <Router>
    <App />
  </Router>
);

export default AppWithRouter;
