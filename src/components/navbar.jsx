import React from 'react'
import { Link } from 'react-router-dom'
import "./Navbar.css";
const Navbar = () => {
  return (
    <div>
      <ul>
        <Link to="/"><li>Home</li></Link>
        <Link to="/About"><li>About Us</li></Link>
        <Link to="/Contact"><li>Contact Us</li></Link>
        <Link to="/Register"><li>Register</li></Link>
        <Link to="/login"><li>login</li></Link>
      </ul>
    </div>
  )
}
export default Navbar
