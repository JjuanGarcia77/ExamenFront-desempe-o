import React from 'react'
import '../styles/header.css'

export default function Header() {
  return (
    <header className="header">
      <div className="container header-content">
        <h1 className="logo">Tienda de tecnología</h1>

        <nav className="nav">
          <a href="#inicio">Inicio</a>
          <a href="#productos">Productos</a>
          <a href="#ofertas">Ofertas</a>
          <a href="#marcas">Marcas</a>
          <a href="#soporte">Soporte</a>
        </nav>

        <div className="icons">
          <span className="material-icons">search</span>
          <span className="material-icons">person</span>
          <div className="cart">
            <span className="material-icons">shopping_cart</span>
            <span className="badge">2</span>
          </div>
        </div>
      </div>
    </header>
  )
}
