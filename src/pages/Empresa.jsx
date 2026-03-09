import './Empresa.css';

const Empresa = () => {
  return (
    <div className="empresa-container">
      <header className="empresa-header">
        <h1>Sobre a TechSolutions</h1>
      </header>

      <section className="empresa-content">
        <div className="section-block">
          <h2>Nossa História</h2>
          <p>
            Fundada em 2015, a TechSolutions nasceu do desejo de simplificar a integração digital 
            para pequenas e médias empresas. O que começou em uma pequena garagem hoje é uma 
            operação que atende clientes em todo o território nacional, sempre focada em 
            performance e inovação constante.
          </p>
        </div>

        <div className="section-block">
          <h2>Missão e Objetivos</h2>
          <p>
            Nossa missão é democratizar o acesso à tecnologia de ponta, permitindo que nossos 
            parceiros foquem no que realmente importa: o crescimento de seus negócios. 
            Objetivamos ser a principal referência em soluções escaláveis de software até 2030.
          </p>
        </div>

        <div className="section-block">
          <h2>Área de Atuação</h2>
          <p>
            Atuamos no desenvolvimento de ecossistemas digitais completos, abrangendo:
          </p>
          <ul className="atuacao-list">
            <li>Desenvolvimento de Software sob medida</li>
            <li>Consultoria em Transformação Digital</li>
            <li>Segurança Cibernética e Cloud Computing</li>
            <li>Integração de Inteligência Artificial para análise de dados</li>
          </ul>
        </div>
      </section>
    </div>
  );
};

export default Empresa;