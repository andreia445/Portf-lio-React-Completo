import React, { useState } from 'react';
import './Header.css';

function Header() {
  const [menuAberto, setMenuAberto] = useState(false);

  const toggleMenu = () => {
    setMenuAberto(!menuAberto);
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1>Andreia</h1>
          <span className="subtitle">Desenvolvedora</span>
        </div>

        <button className="menu-toggle" onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`nav ${menuAberto ? 'ativo' : ''}`}>
          <a href="#sobre">Sobre Mim</a>
          <a href="#projetos">Projetos</a>
          <a href="#contato">Contato</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;