import { Link } from "react-router"
import  "../assets/navbar.css"
import { useState } from "react"
function Navbar() {
    const [open,setopen]=useState(false)



    
      function Dropdown(){
            console.log("dropdown is clicked")
              return (<ul className={`link_ul ${open? "open": "" }`}>
                    <li><Link to="/" >Home</Link> </li>
                    <li><Link to="/about" >About</Link> </li>  
                    <li><Link to="/projects" >Project</Link></li> 
                    <li><Link to="/blog" >Blog</Link></li> 
                    <li><Link to="/contact" >Contact</Link></li> 
                </ul>)
      }
      

    return (
        <>
        <header id="topheader">
            <div id="logo" className="text-2xl font-bold text-[#2d57c9]"> UJWAL LIMBU</div>
            <nav className="navbar">
                {open &&   <Dropdown />}
                <div id="bar" onClick={()=> setopen(!open)}>
                    <i className="fa-solid fa-bars text-2xl lg:mr-3"></i>
                </div>
            </nav>
        </header>
        </>
    )
}

export default Navbar
