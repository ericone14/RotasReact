import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      
      <section className="home-msg">
        <h1>Inovação que Impulsiona o seu Negócio</h1>
        <p className="welcome-msg">
          Bem-vindo à <strong>TechSolutions</strong>. Somos especialistas em transformar desafios 
          complexos em soluções digitais simples, eficientes e escaláveis.
        </p>
      </section>

      <section className="intro-info">
        <h2>O que você encontrará aqui</h2>
        <div className="info-grid">
          <div className="info-item">
            <h3>Nossos Produtos</h3>
            <p>Conheça nossas ferramentas de software e hardware de última geração.</p>
          </div>
          <div className="info-item">
            <h3>Nossa História</h3>
            <p>Saiba como nos tornamos referência em tecnologia no mercado nacional.</p>
          </div>
          <div className="info-item">
            <h3>Suporte Especializado</h3>
            <p>Estamos prontos para atender suas dúvidas e criar projetos personalizados.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;