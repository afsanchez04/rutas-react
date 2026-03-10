import { BrowserRouter, Route, Routes } from "react-router-dom"
import { Home } from "./pages/Home"
import { About } from "./pages/About"
import { Contact } from "./pages/Contact"
import { Header } from "./components/Header"


export const App = () => {
  return (
    <>
      <BrowserRouter>
        <Header />
        {/* Aquí debe ir el Header */}
        <Routes>
          <Route path="/" element={<Home />}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/contact" element={<Contact/>}/>
        </Routes>
      </BrowserRouter>

      <h1>Boooootstrap</h1>
      <button className="btn btn-primary">Botón</button>
    </>
  )
}
