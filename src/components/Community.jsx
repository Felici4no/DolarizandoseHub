import React from 'react';
import './Community.css';

const Community = () => {
    return (
        <section id="community" className="community">
            <div className="container">
                <h2 className="section-title">Nossa Comunidade</h2>
                <div className="community-wrapper">
                    <div className="community-info">
                        <h3>Conecte-se com quem faz acontecer</h3>
                        <p>
                            Faça parte de uma rede exclusiva de empreendedores brasileiros que estão desbravando o mercado internacional. Troque experiências, encontre parceiros e acelere seu crescimento.
                        </p>
                        <ul className="benefits-list">
                            <li> Networking de alto nível</li>
                            <li> Mentorias exclusivas</li>
                            <li> Eventos presenciais e online</li>
                        </ul>
                        <a href="#" className="btn btn-primary">Juntar-se à Comunidade</a>
                    </div>
                    <div className="community-visual">
                        <div className="stat-card">
                            <span className="number">900k+</span>
                            <span className="label">Pessoas Impactadas</span>
                        </div>
                        <div className="stat-card">
                            <span className="number">$10M+</span>
                            <span className="label">Em Negócios Gerados</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Community;
