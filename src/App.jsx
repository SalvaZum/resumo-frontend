import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react'
import Navbar from './components/Navbar.jsx';

const LazyHome = lazy(() => import('./pages/Home.jsx') )
const LazyCatalogo = lazy(() => import('./pages/Catalogo.jsx') )
const LazyAdmin = lazy(() => import('./pages/Admin.jsx') )

function App() {
  return (
    <>
      <BrowserRouter>
        {/* BARRA DE NAVEGACION */}
        <Navbar></Navbar>

        <Suspense>
          <Routes>
            <Route path='/' element={<LazyHome />}></Route>

            <Route path='/catalogo' element={<LazyCatalogo />}></Route>

            <Route path='/panelAdministrador' element={<LazyAdmin />} ></Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </>
  )
}

export default App
