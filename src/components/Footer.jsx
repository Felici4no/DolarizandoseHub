import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer id="footer" className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="footer-brand">
                        <h3>DOLARIZANDO-SE</h3>
                        <p>Sua ponte para o sucesso internacional.</p>
                    </div>
                    <div className="footer-links">
                        <h4>Links Rápidos</h4>
                        <ul>
                            <li><a href="#hero">Início</a></li>
                            <li><a href="#services">Serviços</a></li>
                            <li><a href="#community">Comunidade</a></li>
                            <li><a href="https://www.instagram.com/dolarizandose/" target="_blank" rel="noopener noreferrer">Instagram</a></li>
                        </ul>
                    </div>
                    <div className="footer-contact">
                        <h4>Contato</h4>
                        <p>contato@dolarizandose.com</p>
                        <p>+1 (555) 123-4567</p>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Dolarizando-se. Todos os direitos reservados.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
