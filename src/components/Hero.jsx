import React from 'react';
import './Hero.css';
import WorldMap from './WorldMap';

const Hero = () => {
    return (
        <section id="hero" className="hero">
            <div className="container hero-container">
                <div className="hero-content">
                    <h1>
                        Dolarize seu <span className="highlight">Patrimônio</span> e Empreenda no Exterior
                    </h1>
                    <p>
                        Conecte-se com empreendedores, abra sua empresa nos EUA e garanta um futuro sólido para os seus negócios. A plataforma completa para sua jornada internacional.
                    </p>
                    <div className="hero-buttons">
                        <a href="#services" className="btn btn-primary">Começar Agora</a>
                        <a href="#community" className="btn btn-secondary">Saiba Mais</a>
                    </div>
                </div>
                <div className="hero-image">
                    {/* Placeholder for a hero illustration or just using CSS shapes/bg */}
                    <div className="hero-visual-abstract">
                        <WorldMap />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
