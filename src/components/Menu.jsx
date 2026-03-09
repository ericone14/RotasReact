import { Link } from 'react-router-dom';
import './Menu.css';

const Menu = () => {
  return (
    <nav className="menu-container">
      <div className="logo">
        <Link to="/">TechSolutions</Link>
      </div>
      <ul className="menu-list">
        <li>
          <Link to="/" className="menu-link">Home</Link>
        </li>
        <li>
          <Link to="/produtos" className="menu-link">Produtos</Link>
        </li>
        <li>
          <Link to="/empresa" className="menu-link">Empresa</Link>
        </li>
        <li>
          <Link to="/contato" className="menu-link">Contato</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Menu;