import { BrowserRouter, Routes, Route } from 'react-router-dom';

// Importação dos Componentes de Layout
import Menu from './components/Menu';
import Footer from './components/Footer';

// Importação das Páginas
import Home from './pages/Home';
import Produtos from './pages/Produtos';
import Empresa from './pages/Empresa';
import Contato from './pages/Contato';

// Estilo Global
import './App.css';

function App() {
  return (
    /* 1. BrowserRouter: Envolve toda a aplicação para habilitar o roteamento */
    <BrowserRouter>
      <div className="app-container">
        
        <Menu />

        <main className="content">
          <Routes>
    
            <Route path="/" element={<Home />} />
            <Route path="/produtos" element={<Produtos />} />
            <Route path="/empresa" element={<Empresa />} />
            <Route path="/contato" element={<Contato />} />
            
            <Route path="*" element={<h1>Página não encontrada</h1>} />
          </Routes>
        </main>

        <Footer />
        
      </div>
    </BrowserRouter>
  );
}

export default App;