import React from 'react';
import './Header.css';
import logo from '../assets/logo.png';

const Header = () => {
    return (
        <header className="header">
            <div className="container header-container">
                <div className="logo">
                    <img src={logo} alt="Dolarizando-se Logo" />
                    <span>DOLARIZANDO-SE</span>
                </div>
                <nav className="nav">
                    <ul>
                        <li><a href="#hero">Início</a></li>
                        <li><a href="#community">Comunidade</a></li>
                        <li><a href="#services">Serviços</a></li>
                        <li><a href="#footer" className="btn btn-primary">Contato</a></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;
