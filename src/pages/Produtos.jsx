import './Produtos.css';

const Produtos = () => {
  
  const listaProdutos = [
    { id: 1, nome: "Cloud Nexus", desc: "Plataforma de gestão em nuvem de alta performance." },
    { id: 2, nome: "Security Shield", desc: "Proteção avançada contra ameaças digitais em tempo real." },
    { id: 3, nome: "Data Insight", desc: "Análise de dados com inteligência artificial para decisões rápidas." },
    { id: 4, nome: "DevConnect API", desc: "Integração simplificada para ecossistemas de software modernos." }
  ];

  return (
    <div className="produtos-container">
      <header className="produtos-header">
        <h1>Nossas Soluções</h1>
        <p>
          Na TechSolutions, desenvolvemos produtos que utilizam tecnologia de ponta 
          para otimizar processos e escalar o seu negócio. Confira nosso catálogo:
        </p>
      </header>

      <section className="produtos-grid">
        {listaProdutos.map((produto) => (
          <div key={produto.id} className="produto-card">
            <h3>{produto.nome}</h3>
            <p>{produto.desc}</p>
            <button className="btn-saiba-mais">Saiba mais</button>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Produtos;