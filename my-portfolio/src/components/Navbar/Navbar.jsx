import React, { useState } from "react";
import "./Navbar.css";
import AnchorLink from "react-anchor-link-smooth-scroll";

const Navbar = () => {
  const [menu, setMenu] = useState("home");
  const [isOpen, setIsOpen] = useState(false);

  // Toggle mobile menu
  const toggleMenu = () => setIsOpen(!isOpen);

  // Handle link click
  const handleLinkClick = (section) => {
    setMenu(section);
    setIsOpen(false); // close menu after clicking
  };

  return (
    <nav className="navbar">
      {/* Logo */}
      <h1 className="name">SOUNDARIYA</h1>

      {/* Hamburger icon */}
      <div className="menu-icon" onClick={toggleMenu}>
        {isOpen ? "✖" : "☰"}
      </div>

      {/* Navigation menu */}
      <ul className={`nav-menu ${isOpen ? "open" : ""}`}>
        {["home", "about", "skills", "projects", "contact"].map((item) => (
          <li key={item} className={menu === item ? "active" : ""}>
            <AnchorLink
              href={`#${item}`}
              onClick={() => handleLinkClick(item)}
            >
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </AnchorLink>
          </li>
        ))}

        {/* Mobile Connect button (only shows on mobile) */}
        <li className="mobile-connect">
          <AnchorLink href="#contact" onClick={() => handleLinkClick("contact")}>
            Connect with me
          </AnchorLink>
        </li>
      </ul>

      {/* Desktop Connect button (hidden on mobile) */}
      <div className="nav-connect">
        <AnchorLink href="#contact" onClick={() => handleLinkClick("contact")}>
          Connect with me
        </AnchorLink>
      </div>
    </nav>
  );
};

export default Navbar;











