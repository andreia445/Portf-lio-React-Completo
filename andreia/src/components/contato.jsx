import React, { useState } from 'react';
import './Contato.css';

function Contato() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    mensagem: ''
  });

  const [enviado, setEnviado] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.nome && formData.email && formData.mensagem) {
      setEnviado(true);
      setFormData({ nome: '', email: '', mensagem: '' });
      setTimeout(() => setEnviado(false), 5000);
    }
  };

  const redesSociais = [
    { nome: 'LinkedIn', emoji: '💼', url: '#' },
    { nome: 'GitHub', emoji: '🐙', url: '#' },
    { nome: 'Instagram', emoji: '📸', url: '#' },
    { nome: 'Twitter', emoji: '🐦', url: '#' }
  ];

  return (
    <section id="contato" className="contato">
      <div className="contato-container">
        <h2>Entre em Contato</h2>
        <p className="contato-subtitulo">
          Vamos conversar! Estou sempre aberta a novas oportunidades e ideias
        </p>

        <div className="contato-conteudo">
          <div className="redes-sociais">
            <h3>Redes Sociais</h3>
            <div className="redes-grid">
              {redesSociais.map((rede, index) => (
                <a
                  key={index}
                  href={rede.url}
                  className="rede-social"
                  title={rede.nome}
                >
                  <span className="rede-emoji">{rede.emoji}</span>
                  <span className="rede-nome">{rede.nome}</span>
                </a>
              ))}
            </div>

            <div className="contato-info">
              <h3>Informações</h3>
              <p>
                <strong>Email:</strong>{' '}
                <a href="mailto:seu.email@gmail.com">seu.email@gmail.com</a>
              </p>
              <p>
                <strong>Localização:</strong> São Paulo, Brasil
              </p>
              <p>
                <strong>Status:</strong> <span className="status-ativo">Aberta para novos desafios</span>
              </p>
            </div>
          </div>

          <form className="formulario-contato" onSubmit={handleSubmit}>
            <h3>Envie uma Mensagem</h3>

            {enviado && (
              <div className="mensagem-sucesso">
                ✅ Mensagem enviada com sucesso! Obrigada pelo contato.
              </div>
            )}

            <div className="form-grupo">
              <label htmlFor="nome">Nome *</label>
              <input
                type="text"
                id="nome"
                name="nome"
                value={formData.nome}
                onChange={handleChange}
                placeholder="Seu nome"
                required
              />
            </div>

            <div className="form-grupo">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="seu.email@gmail.com"
                required
              />
            </div>

            <div className="form-grupo">
              <label htmlFor="mensagem">Mensagem *</label>
              <textarea
                id="mensagem"
                name="mensagem"
                value={formData.mensagem}
                onChange={handleChange}
                placeholder="Escreva sua mensagem aqui..."
                rows="5"
                required
              ></textarea>
            </div>

            <button type="submit" className="btn-enviar">
              Enviar Mensagem
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contato;