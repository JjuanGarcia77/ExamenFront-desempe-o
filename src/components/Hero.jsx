import React from 'react'
import '../styles/hero.css'

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="container hero-content">
        <div className="hero-text">
          <h1>La Mejor Tecnología al Mejor Precio</h1>
          <p>
            Descubra nuestra amplia selección de productos tecnológicos de última generación.
            Desde smartphones hasta portátiles, tenemos todo lo que necesitas para estar conectado.
          </p>
          <div className="hero-buttons">
            <a href="#productos" className="btn btn-primary">Ver productos</a>
            <a href="#ofertas" className="btn btn-secondary">Ofertas especiales</a>
          </div>
        </div>
        <div className="hero-image">
          <img src="https://images.unsplash.com/photo-1758467700789-d6f49099c884?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwZWxlY3Ryb25pY3MlMjBzdG9yZSUyMHByb2R1Y3RzfGVufDF8fHx8MTc1ODU2NDUzNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral" alt="Tecnología" />
        </div>
      </div>
    </section>
  )
}
