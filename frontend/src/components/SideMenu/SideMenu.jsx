import React, { useState } from "react";
import { Link } from "react-router-dom";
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

  const menuItems = [
    { icon: <FaHome />, label: "Home", route: "/" },
    { icon: <MdOutlineSensors />, label: "Sensor", route: "/Sensores" },
    { icon: <FaMapMarkerAlt />, label: "Local", route: "/Ambientes" },
  ];

  return (
    <div className={`sideMenu ${isOpen ? "open" : ""}`}>

      {/* 🔵 BOTÃO DE ABRIR/FECHAR */}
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

      {/* 🔵 LISTA DE ITENS */}
      <ul className="sideMenuList">
        {menuItems.map((item, index) => (
          <li key={index} className="sideMenuItem">
            <Link to={item.route} className="sideMenuLink">
              {item.icon}
              {isOpen && <span className="sideMenuLabel">{item.label}</span>}
            </Link>
          </li>
        ))}
      </ul>

      {/* 🔵 LOGOUT NO FINAL */}
      <div className="logoutContainer">
        <div className="sideMenuItem logoutButton">
          <FaSignOutAlt />
          {isOpen && <span className="sideMenuLabel">Logout</span>}
        </div>
      </div>

    </div>
  );
}

export default SideMenu;
