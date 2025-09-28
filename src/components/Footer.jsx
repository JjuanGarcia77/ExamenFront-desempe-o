import React from 'react';
import '../styles/footer.css'

import { FaPhoneAlt, FaMapMarkerAlt, FaInstagram, FaFacebookF, FaLinkedinIn, FaLock, FaTruck, FaHeadset } from 'react-icons/fa';
import { MdOutlineMailOutline } from 'react-icons/md';


const Footer = () => {
  return (
    <footer className="footer-principal">
      <div className="footer-contenido">
        
        <div className="footer-seccion footer-tienda">
          <h4 className="footer-titulo">Tienda de tecnología</h4>
          <p className="footer-descripcion">
            Tu tienda de confianza para productos tecnológicos de última generación. Calidad garantizada y los mejores precios del mercado.
          </p>
          <ul className="footer-contacto">
            <li className="contacto-item">
              <FaPhoneAlt className="contacto-icono" /> (555) 987-6543
            </li>
            <li className="contacto-item">
              <MdOutlineMailOutline className="contacto-icono" /> info@techstore.com
            </li>
            <li className="contacto-item">
              <FaMapMarkerAlt className="contacto-icono" /> Centro Comercial Tech Plaza
            </li>
          </ul>
        </div>

        <div className="footer-seccion footer-categorias">
          <h4 className="footer-titulo">Categorías</h4>
          <ul className="footer-lista-enlaces">
            <li><a href="#telefonos">Teléfonos inteligentes</a></li>
            <li><a href="#portatiles">Computadoras portátiles</a></li>
            <li><a href="#juego-azar">Juego de azar</a></li>
            <li><a href="#audio">Audio</a></li>
            <li><a href="#accesorios">Accesorios</a></li>
          </ul>
        </div>

        <div className="footer-seccion footer-soporte">
          <h4 className="footer-titulo">Soporte</h4>
          <ul className="footer-lista-enlaces">
            <li><a href="#ayuda">Centro de Ayuda</a></li>
            <li><a href="#garantias">Garantías</a></li>
            <li><a href="#devoluciones">Devoluciones</a></li>
            <li><a href="#envios">Información de Envíos</a></li>
            <li><a href="#contacto">Contactar Soporte</a></li>
          </ul>
        </div>

        <div className="footer-seccion footer-siguenos">
          <h4 className="footer-titulo">Síguenos</h4>
          <div className="footer-redes-sociales">
            <a href="#instagram" aria-label="Instagram"><FaInstagram className="redes-icono" /></a>
            <a href="#facebook" aria-label="Facebook"><FaFacebookF className="redes-icono" /></a>
            <a href="#linkedin" aria-label="LinkedIn"><FaLinkedinIn className="redes-icono" /></a>
          </div>

          <ul className="footer-servicios-rapidos">
            <li className="servicio-item">
              <FaLock className="servicio-icono" /> Pago Seguro
            </li>
            <li className="servicio-item">
              <FaTruck className="servicio-icono" /> Envío rápido
            </li>
            <li className="servicio-item">
              <FaHeadset className="servicio-icono" /> Soporte 24/7
            </li>
          </ul>
        </div>
      </div>

      <hr className="footer-divisor" />

      <div className="footer-pie">
        <p className="footer-derechos">
          © 2025 Tienda Tecnológica. Todos los derechos reservados.
        </p>
        <ul className="footer-politicas">
          <li><a href="#privacidad">Política de Privacidad</a></li>
          <li><a href="#terminos">Términos y condiciones</a></li>
          <li><a href="#cookies">Política de cookies</a></li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;