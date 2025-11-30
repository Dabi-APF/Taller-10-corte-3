import { BrowserRouter, Routes, Route } from 'react-router-dom' // 1. Importar el Router
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/home'
import Detail from './pages/detail' // 2. Importar la nueva vista de detalle

function App() {
  return (
    // 3. Envolver toda la aplicación en BrowserRouter
    <BrowserRouter>
      <div className="d-flex flex-column min-vh-100">
        <Header />
        
        {/* 4. El contenido cambiante va dentro de main */}
        <main className="flex-grow-1">
          <Routes>
            {/* Ruta principal muestra el Home */}
            <Route path="/" element={<Home />} />
            
            {/* Ruta de detalle recibe el ID */}
            <Route path="/item/:id" element={<Detail />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
