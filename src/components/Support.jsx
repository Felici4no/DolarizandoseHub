import React from 'react';
import './Support.css';
import deviceMockup from '../assets/support_devices_mockup.png';

const Support = () => {
    return (
        <section className="support-section">
            <div className="container support-container">
                <div className="support-content">
                    <div className="support-badge">Suporte 24h</div>
                    <h2>Tenha o controle total na palma da sua mão</h2>
                    <p>
                        Com o App Dolarizando-se e nossa plataforma Desktop, você gerencia seu patrimônio,
                        acompanha processos e acessa suporte especializado a qualquer hora, em qualquer lugar.
                    </p>
                    <ul className="support-features">
                        <li>✓ Acompanhamento em tempo real</li>
                        <li>✓ Chat direto com especialistas</li>
                        <li>✓ Documentação segura na nuvem</li>
                    </ul>
                    <button className="btn btn-primary">Baixar App</button>
                </div>
                <div className="support-visual">
                    {/* Image will be generated and placed in assets */}
                    <img src={deviceMockup} alt="Dolarizando-se App and Desktop Platform" />
                </div>
            </div>
        </section>
    );
};

export default Support;
