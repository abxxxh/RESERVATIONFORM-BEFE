import React from 'react'
import { NavLink } from 'react-router-dom'
import './Header.css'

const Header = () => {
  return (
    <header className="header">
       {/* Logo */}
        <div className="header__logo">
          <img
            src="https://storage.googleapis.com/gd-prod/images/a910d418-7123-4bc4-aa3b-ef7e25e74ae6.60c498c559810aa0.webp"
            alt="Logo"
          />
        </div>

      <nav className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/view-reservations">View Reservations</NavLink>
      </nav>
    </header>
  )
}

export default Header