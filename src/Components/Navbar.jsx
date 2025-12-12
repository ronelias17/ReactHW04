import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Navbar() {
    const ActiveCheckFunc = ({ isActive }) => ({ color: isActive ? 'red' : 'black' })
    return (
    <div style={{ display: "flex", justifyContent: "center", gap: "40px" }}>
      <NavLink to="/" style={ActiveCheckFunc}>Home</NavLink> 
      <NavLink to="/about" style={ActiveCheckFunc}>About</NavLink>
      <NavLink to="/characters" style={ActiveCheckFunc}>Characters</NavLink>
    </div>
  )
}
