import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx'
import Catalogo from './pages/Catalogo.jsx'
import Admin from './pages/Admin.jsx';
import Navbar from './components/Navbar.jsx';

function App() {
  return (
    <>
      <BrowserRouter>
        {/* BARRA DE NAVEGACION */}
        <Navbar></Navbar>

        <Routes>
          <Route path='/' element={<Home />}></Route>

          <Route path='/catalogo' element={<Catalogo />}></Route>

          <Route path='/panelAdministrador' element={<Admin />} ></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
