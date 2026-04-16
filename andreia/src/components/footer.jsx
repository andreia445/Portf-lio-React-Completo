import React from 'react';
import './Footer.css';

function Footer() {
  const anoAtual = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-conteudo">
          <div className="footer-secao">
            <h3>Andreia</h3>
            <p>Desenvolvedora Front-end apaixonada por criar experiências incríveis.</p>
          </div>

          <div className="footer-secao">
            <h4>Links Rápidos</h4>
            <ul>
              <li><a href="#sobre">Sobre Mim</a></li>
              <li><a href="#projetos">Projetos</a></li>
              <li><a href="#contato">Contato</a></li>
            </ul>
          </div>

          <div className="footer-secao">
            <h4>Tecnologias</h4>
            <ul>
              <li><a href="#">React</a></li>
              <li><a href="#">JavaScript</a></li>
              <li><a href="#">CSS3</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-divider"></div>

        <div className="footer-bottom">
          <p>
            © {anoAtual} Andreia. Todos os direitos reservados.
          </p>
          <p className="desenvolvido-por">
            Desenvolvido com <span className="coracao">❤️</span> e React
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;