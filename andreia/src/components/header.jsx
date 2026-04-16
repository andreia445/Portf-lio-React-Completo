import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <h1>Andreia</h1>
          <p className="subtitle">Desenvolvedora Frontend</p>
        </div>
        <nav className="menu">
          <ul>
            <li><a href="#projetos">Projetos</a></li>
            <li><a href="#sobre">Sobre</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header