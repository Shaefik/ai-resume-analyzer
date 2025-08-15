import React from "react";
import {Link} from "react-router";
 const Navbar= ()=>{
     return (
         <nav className="navbar">
             <Link>
                 <p className="text-2xl font-bold text-gradient">RESUME</p>
             </Link>
             <Link to="/upload" className="primary-button w-fit">
                 Upload resume
             </Link>

         </nav>
     )
 }
 export default Navbar