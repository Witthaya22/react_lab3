import React from 'react'
import { NavLink } from 'react-router-dom'
import './navbar.css'
function NavBar() {
  return (
    <>
    <div className="navbar"> |
        <NavLink to="/">Home</NavLink>  |
        <NavLink to="/about">About</NavLink> |
        <NavLink to="/contact">Contact</NavLink> |
        {/* <NavLink to="/home">Home</NavLink> */}
    </div>
    </>
  )
}

export default NavBar
