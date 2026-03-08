import React, { useState } from "react";
import "./navbar.css";

function Navbar() {

  const [active, setActive] = useState("Home");

  const links = ["Home", "About", "Services", "Contact"];

  return (
    <nav className="navbar">
      {links.map((link) => (
        <a
          key={link}
          className={active === link ? "active" : ""}
          onClick={() => setActive(link)}
        >
          {link}
        </a>
      ))}
    </nav>
  );
}

export default Navbar;