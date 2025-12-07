import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  FaHome, 
  FaMapMarkerAlt, 
  FaHistory, 
  FaChevronRight, 
  FaChevronLeft, 
  FaSignOutAlt
} from "react-icons/fa";
import { MdOutlineSensors } from "react-icons/md";

import "./SideMenu.css";

function SideMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [hover, setHover] = useState(false);
  const navigate = useNavigate();

  const menuItems = [
    { icon: <FaHome />, label: "Home", route: "/Home" , ariaLabel: "Ir para a página inicial"},
    { icon: <MdOutlineSensors />, label: "Sensor", route: "/Sensores", ariaLabel: "Ir para a página de sensores" },
    { icon: <FaMapMarkerAlt />, label: "Local", route: "/Ambientes", ariaLabel: "Ir para a página de ambientes" },
    { icon: <FaHistory/>, label: "Histórico", route: "/Historico", ariaLabel: "Ir para a página de histórico" },
  ];

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    navigate('/');
  };

  return (
    <div className={`sideMenuWrapper ${isOpen ? "menuOpen" : ""}`}>
      <div className={`sideMenu ${isOpen ? "open" : ""}`}>

        <div
          className="sideMenuToggle"
          onClick={() => setIsOpen(!isOpen)}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          {hover ? (
            isOpen ? <FaChevronLeft className="seta" /> : <FaChevronRight className="seta" />
          ) : (
            <div className="sideMenuLine" />
          )}
        </div>

        <ul className="sideMenuList">
          {menuItems.map((item, index) => (
            <li key={index} className="sideMenuItem">
              <Link to={item.route} className="sideMenuLink" aria-label={item.ariaLabel}>
                {item.icon}
                {isOpen && <span className="sideMenuLabel">{item.label}</span>}
              </Link>
            </li>
          ))}
        </ul>


          <div className="sideMenuBottom">
          <div className="logoutContainer">
            <div className="sideMenuItem logoutButton" onClick={handleLogout}>
              <FaSignOutAlt />
              {isOpen && <span className="sideMenuLabel">Logout</span>}
            </div>
          </div>

          {isOpen && (
            <div className="sideMenuFooter">
              <span>Smart City ©</span>
            </div>
          )}
        </div>



      </div>

      
      <div className="contentArea">

      </div>
    </div>
  );
}

export default SideMenu;
