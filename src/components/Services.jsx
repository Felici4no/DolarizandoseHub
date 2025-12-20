import React, { useState } from 'react';
import { FaBuilding, FaUniversity, FaFileInvoiceDollar, FaMapMarkerAlt, FaTimes } from 'react-icons/fa';
import './Services.css';

const Services = () => {
    const [flippedCards, setFlippedCards] = useState({});

    const handleFlip = (index) => {
        setFlippedCards(prev => ({
            ...prev,
            [index]: !prev[index]
        }));
    };

    const servicesData = [
        {
            title: "Abertura de Empresa",
            desc: "Processo completo para abrir sua LLC ou Corp nos EUA sem sair do Brasil.",
            details: "Cuidamos de toda a burocracia para registrar sua empresa na Flórida, Delaware ou Wyoming. Inclui obtenção do EIN e Operating Agreement.",
            icon: <FaBuilding />
        },
        {
            title: "Conta Bancária",
            desc: "Acesso a bancos americanos para receber e pagar em dólares com facilidade.",
            details: "Parcerias diretas com bancos digitais e tradicionais americanos. Abra sua conta PJ (Business) 100% online e receba seu cartão de débito.",
            icon: <FaUniversity />
        },
        {
            title: "Contabilidade e Impostos",
            desc: "Gestão fiscal completa para manter sua empresa em dia com o IRS.",
            details: "Nossos CPAs cuidam dos seus tax returns anuais e bookkeeping mensal. Evite multas e mantenha sua empresa em compliance com o governo americano.",
            icon: <FaFileInvoiceDollar />
        },
        {
            title: "Endereço Virtual",
            desc: "Tenha um endereço comercial de prestígio nos EUA para sua correspondência.",
            details: "Endereço físico real (não PO Box) para receber correspondências oficiais e mercadorias. Digitalizamos tudo o que chega para você.",
            icon: <FaMapMarkerAlt />
        }
    ];

    return (
        <section id="services" className="services">
            <div className="container">
                <h2 className="section-title">Nossos Serviços</h2>
                <div className="services-grid">
                    {servicesData.map((service, index) => (
                        <div
                            className={`service-card-container ${flippedCards[index] ? 'flipped' : ''}`}
                            key={index}
                            onClick={() => handleFlip(index)}
                        >
                            <div className="service-card-inner">
                                <div className="service-card-front">
                                    <div className="icon-wrapper">
                                        {service.icon}
                                    </div>
                                    <h3>{service.title}</h3>
                                    <p>{service.desc}</p>
                                    <span className="learn-more">Clique para detalhes &rarr;</span>
                                </div>
                                <div className="service-card-back">
                                    <div className="back-header">
                                        <h3>{service.title}</h3>
                                        <button className="close-btn" aria-label="Close details">
                                            <FaTimes />
                                        </button>
                                    </div>
                                    <div className="back-content">
                                        <p>{service.details}</p>
                                        <ul className="details-list">
                                            <li>✓ Processo 100% Online</li>
                                            <li>✓ Suporte em Português</li>
                                            <li>✓ Agilidade e Segurança</li>
                                        </ul>
                                        <button className="btn btn-secondary btn-sm">Contratar Agora</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
