import React from 'react';
import './SobreMim.css';

function SobreMim() {
  const habilidades = [
    'React',
    'JavaScript',
    'CSS3',
    'HTML5',
    'Git',
    'Responsive Design'
  ];

  return (
    <section id="sobre" className="sobre-mim">
      <div className="sobre-container">
        <div className="sobre-imagem">
          <div className="imagem-placeholder">
            <span>Sua Foto Aqui</span>
          </div>
        </div>

        <div className="sobre-conteudo">
          <h2>Sobre Mim</h2>
          <p className="apresentacao">
            Olá! Sou uma desenvolvedora apaixonada por criar experiências web incríveis.
            Tenho experiência com React, JavaScript e desenvolvimento responsivo.
          </p>

          <p className="descricao">
            Adoro resolver problemas através do código e estou sempre buscando aprender novas
            tecnologias. Meu objetivo é criar interfaces bonitas e funcionais que façam a
            diferença na vida dos usuários.
          </p>

          <div className="habilidades">
            <h3>Habilidades</h3>
            <div className="habilidades-lista">
              {habilidades.map((habilidade, index) => (
                <span key={index} className="badge">
                  {habilidade}
                </span>
              ))}
            </div>
          </div>

          <a href="#contato" className="btn-primario">
            Entre em Contato
          </a>
        </div>
      </div>
    </section>
  );
}

export default SobreMim;