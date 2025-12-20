import React from 'react';
import { FaBuilding, FaUniversity, FaFileInvoiceDollar, FaMapMarkerAlt } from 'react-icons/fa';
import './Services.css';

const Services = () => {
    const servicesData = [
        {
            title: "Abertura de Empresa",
            desc: "Processo completo para abrir sua LLC ou Corp nos EUA sem sair do Brasil.",
            icon: <FaBuilding />
        },
        {
            title: "Conta Bancária",
            desc: "Acesso a bancos americanos para receber e pagar em dólares com facilidade.",
            icon: <FaUniversity />
        },
        {
            title: "Contabilidade e Impostos",
            desc: "Gestão fiscal completa para manter sua empresa em dia com o IRS.",
            icon: <FaFileInvoiceDollar />
        },
        {
            title: "Endereço Virtual",
            desc: "Tenha um endereço comercial de prestígio nos EUA para sua correspondência.",
            icon: <FaMapMarkerAlt />
        }
    ];

    return (
        <section id="services" className="services">
            <div className="container">
                <h2 className="section-title">Nossos Serviços</h2>
                <div className="services-grid">
                    {servicesData.map((service, index) => (
                        <div className="service-card" key={index}>
                            <div className="icon-wrapper">
                                {service.icon}
                            </div>
                            <h3>{service.title}</h3>
                            <p>{service.desc}</p>
                            <a href="#" className="learn-more">Saiba mais &rarr;</a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
