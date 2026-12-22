import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Cabecalho from './components/Cabecalho'
import Rodape from './components/Rodape'
import HomePage from './pages/HomePage'
import UsuariosPage from './pages/UsuariosPage'
import CadastrarPage from './pages/CadastrarPage'
import ClientesPage from './pages/ClientesPage'
import CadastrarClientesPage from './pages/CadastrarClientesPage'


function App() {
  return (
    <>
      <BrowserRouter>
        <Cabecalho />
        <main>
          <Routes>
            <Route path='/' element={<HomePage />} />
            <Route path='/lista-usuarios' element={<UsuariosPage />} />
            <Route path='/cadastrar' element={<CadastrarPage />} />
            <Route path='/lista-clientes' element={<ClientesPage />} />
            <Route path='/cadastrar-clientes' element={<CadastrarClientesPage />} />
          </Routes>
        </main>
        <Rodape />
      </BrowserRouter>
    </>
  )
}

export default App
