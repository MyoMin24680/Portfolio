
import './App.css'
import Homes from './assets/Pages/Homes'
import Navbar from './compoment/Navbar'
import { Route,Routes } from 'react-router-dom'

function App() {
 

  return (
    <>
     <Navbar/>
    <Routes>
      <Route path="/" element={<Homes section='home'/>}  />
      
      
      <Route path="/about" element={<Homes section='about'/>} />
      <Route path="/projects" element={<Homes section='projects'/>} />
      <Route path="/contact" element={<Homes section='contact'/>} />
      <Route path="*" element={<h1>404 Not Found</h1>} />
    </Routes>

    </>
  )
}

export default App
