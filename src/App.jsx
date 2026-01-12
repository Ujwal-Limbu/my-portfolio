import {Router,Route, Routes} from "react-router"
import './App.css'
import Navbar from "./components/navbar"
import Footer from "./components/footer"
import Home from "./pages/home"
import About from "./pages/about"
import Projects from "./pages/projects"
import Blog from "./pages/blog"
import Contact from "./pages/contact"
import Contact2 from "./pages/demoform"
function App() {


  return (
    <>

       <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About/>}/>
        <Route path="/projects" element={<Projects/>}/>
        <Route path="/blog" element={<Blog/>}/>
        <Route path="/contact" element={<Contact/>}/>
      </Routes>
      <Footer/>
    </>
  )
}

export default App
