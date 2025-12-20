import React, { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import './Header.css';
import logo from '../assets/logo.png';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    return (
        <header className="header">
            <div className="container header-container">
                <div className="logo">
                    <img src={logo} alt="Dolarizando-se Logo" />
                    <span><span className="brand-blue">DOLARIZANDO</span><span className="brand-red">-SE</span></span>
                </div>

                <div className="menu-icon" onClick={toggleMenu}>
                    {isMenuOpen ? <FaTimes /> : <FaBars />}
                </div>

                <nav className={`nav ${isMenuOpen ? 'active' : ''}`}>
                    <ul>
                        <li><a href="#hero" onClick={closeMenu}>Início</a></li>
                        <li><a href="#community" onClick={closeMenu}>Comunidade</a></li>
                        <li><a href="#services" onClick={closeMenu}>Serviços</a></li>
                        <li><a href="#login" className="btn-login" onClick={closeMenu}>Entrar</a></li>
                        <li><a href="#footer" className="btn btn-primary" onClick={closeMenu}>Contato</a></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;
