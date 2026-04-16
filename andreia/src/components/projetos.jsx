import React from 'react';
import './Projetos.css';

function Projetos() {
  const projetos = [
    {
      id: 1,
      titulo: 'E-commerce Moderno',
      descricao: 'Plataforma de vendas com React, funcionalidades de carrinho e checkout.',
      tecnologias: ['React', 'CSS3', 'JavaScript'],
      imagem: '🛍️'
    },
    {
      id: 2,
      titulo: 'Dashboard Financeiro',
      descricao: 'Dashboard com gráficos interativos para visualização de dados financeiros.',
      tecnologias: ['React', 'Charts', 'API'],
      imagem: '📊'
    },
    {
      id: 3,
      titulo: 'App de Tarefas',
      descricao: 'Aplicação para gerenciamento de tarefas com localStorage e interface amigável.',
      tecnologias: ['React', 'JavaScript', 'CSS'],
      imagem: '✅'
    },
    {
      id: 4,
      titulo: 'Blog Pessoal',
      descricao: 'Blog responsivo com posts, categorias e sistema de busca implementado.',
      tecnologias: ['React', 'Markdown', 'Responsive'],
      imagem: '📝'
    },
    {
      id: 5,
      titulo: 'Portfólio 3D',
      descricao: 'Portfólio interativo com animações 3D e efeitos visuais impressionantes.',
      tecnologias: ['Three.js', 'React', 'WebGL'],
      imagem: '🎨'
    },
    {
      id: 6,
      titulo: 'Streaming de Vídeos',
      descricao: 'Plataforma de streaming com player customizado e recomendações.',
      tecnologias: ['React', 'Video.js', 'API'],
      imagem: '🎬'
    }
  ];

  return (
    <section id="projetos" className="projetos">
      <div className="projetos-container">
        <h2>Meus Projetos</h2>
        <p className="projetos-subtitulo">
          Confira alguns dos projetos que desenvolvi com dedicação e criatividade
        </p>

        <div className="projetos-grid">
          {projetos.map((projeto) => (
            <div key={projeto.id} className="projeto-card">
              <div className="projeto-imagem">
                <span className="emoji">{projeto.imagem}</span>
              </div>

              <div className="projeto-conteudo">
                <h3>{projeto.titulo}</h3>
                <p>{projeto.descricao}</p>

                <div className="projeto-tecnologias">
                  {projeto.tecnologias.map((tech, index) => (
                    <span key={index} className="tech-badge">
                      {tech}
                    </span>
                  ))}
                </div>

                <a href="#" className="btn-secundario">
                  Ver Projeto →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projetos;