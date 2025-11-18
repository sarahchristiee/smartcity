import React, { useState } from "react";
import { Link } from "react-router-dom";
import { 
  FaHome, 
  FaThermometerHalf, 
  FaMapMarkerAlt, 
  FaHistory, 
  FaChevronRight, 
  FaChevronLeft 
} from "react-icons/fa";
import "./SideMenu.css";

function SideMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [hover, setHover] = useState(false);

  const menuItems = [
    { icon: <FaHome />, label: "Home" },
    { icon: <FaThermometerHalf />, label: "Sensor" },
    { icon: <FaMapMarkerAlt />, label: "Local" },
    { icon: <FaHistory />, label: "Histórico" },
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
          isOpen ? <FaChevronLeft /> : <FaChevronRight />
        ) : (
          <div className="sideMenuLine" />
        )}
      </div>

      <ul className="sideMenuList">
        {menuItems.map((item, index) => (
          <li key={index} className="sideMenuItem">
            <Link to="/" className="sideMenuLink">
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
