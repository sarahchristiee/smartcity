import React, { useState } from 'react';

import SideMenu from './components/SideMenu/SideMenu';
import Login from './Pages/Login/Login';
import Home from './Pages/Home/Home';
import Ambientes from './Pages/Ambientes/Ambientes';
import Sensores from './Pages/Sensores/Sensores';
import Historico from './Pages/Historico/Historico';

import PrivateRoute from './components/PrivateRoute/PrivateRoute';
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import './App.css';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  // const pra guardar o caminho da página de login
  const PagLogin = location.pathname ===  '/';

  return (
    <div className={`appWrapper ${isMenuOpen ? "menuOpen" : ""}`}>
      {/* pra mostrar o side menu em todas as páginas menos no login */}
      {!PagLogin && <SideMenu isOpen={isMenuOpen} setIsOpen={setIsMenuOpen} />}
      
      <div className="contentWrapper">
        <Routes>
          <Route path='/' element={<Login />} />

          {/* rotas privadas */}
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

          <Route path='/Historico' element={
            <PrivateRoute>
              <Historico />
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
