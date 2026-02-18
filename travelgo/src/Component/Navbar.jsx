import React from 'react'
import'../Component/Navbar.css'
import nav from'../assets/nav.jpg'
import {NavLink} from "react-router-dom"

const Navbar = () => {
  return (
    <div>
        <nav className='navbar'
         style={{backgroundImage:`url(${nav})`, width:"100%",height:"90vh",objectFit:'cover'}}
        >
            <h2 className='log'>TravelGo</h2>

            <ul className='nav_link'>
              
                    <NavLink  className="nav-items"to="/about">About Us</NavLink>
                
                    <NavLink className="nav-items"  to="/destination">Destination</NavLink>
               
                    <NavLink className="nav-items" to="/activities">Activities</NavLink>

                    <NavLink className="nav-items" to="/packages">Packages</NavLink>

                    <NavLink className="nav-items" to="/contact">Contact</NavLink>

            </ul>
    </nav>
    </div>
  )
}

export default Navbar 
