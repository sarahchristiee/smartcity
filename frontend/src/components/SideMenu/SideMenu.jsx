import React, { useState } from "react";
import { Link } from "react-router-dom";
import { 
  FaHome, 
  FaMapMarkerAlt, 
  FaHistory, 
  FaChevronRight, 
  FaChevronLeft 
} from "react-icons/fa";
import { MdOutlineSensors } from "react-icons/md";

import "./SideMenu.css";

function SideMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [hover, setHover] = useState(false);

  const menuItems = [
    { icon: <FaHome />, label: "Home", route: "/" },
    { icon: <MdOutlineSensors />, label: "Sensor", route: "/sensor" },
    { icon: <FaMapMarkerAlt />, label: "Local", route: "/Ambientes" },
    { icon: <FaHistory />, label: "Histórico", route: "/historico" },
  ];

  return (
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
            <Link to={item.route} className="sideMenuLink"  aria-label="Navegação entre páginas">
              {item.icon}
              {isOpen && <span className="sideMenuLabel">{item.label}</span>}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SideMenu;
