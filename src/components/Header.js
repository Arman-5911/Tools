import React from "react";
import "./Header.css";

const Header = ({ toggleTheme }) => {
  return (
    <header className="header">
      <h1>🛠️ FreeUse Tools</h1>
      <button className="theme-btn" onClick={toggleTheme}>Toggle Theme</button>
    </header>
  );
};

export default Header;
