import './Contato.css';

const Contato = () => {
  return (
    <div className="contato-container">
      <header className="contato-header">
        <h1>Fale com a TechSolutions</h1>
        <p>Estamos prontos para tirar suas dúvidas e iniciar seu novo projeto tecnológico.</p>
      </header>

      <div className="contato-content">
        
        <section className="contato-info">
          <div className="info-card">
            <h3>📧 E-mail</h3>
            <p>contato@techsolutions.com.br</p>
            <p>suporte@techsolutions.com.br</p>
          </div>

          <div className="info-card">
            <h3>📞 Telefone</h3>
            <p>(11) 4004-1010</p>
            <p>WhatsApp: (11) 98888-7777</p>
          </div>

          <div className="info-card">
            <h3>📍 Endereço</h3>
            <p>Av. Paulista, 1000 - 15º Andar</p>
            <p>São Paulo - SP | CEP: 01310-100</p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Contato;