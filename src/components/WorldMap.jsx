import React, { useState } from 'react';
import './WorldMap.css';
import { FaInfoCircle } from 'react-icons/fa';

const WorldMap = () => {
    const [activeCountry, setActiveCountry] = useState(null);

    const countries = [
        {
            id: 'usa',
            name: 'Estados Unidos',
            path: 'M 150 120 L 220 120 L 240 180 L 180 200 L 130 160 Z', // Approximate shape
            info: 'Mercado gigantesco. Abra sua LLC em poucos dias e acesse o sistema bancário global.',
            status: 'Alta Procura'
        },
        {
            id: 'brazil',
            name: 'Brasil',
            path: 'M 250 300 L 320 300 L 300 420 L 240 380 L 230 320 Z', // Approximate shape
            info: 'Sua base de operações. Exporte serviços e traga dólares para investir aqui.',
            status: 'Origem'
        },
        {
            id: 'europe',
            name: 'Europa',
            path: 'M 400 100 L 480 90 L 490 160 L 440 180 L 410 160 Z', // Approximate shape
            info: 'Diversidade cultural e econômica. Ótimo para nômades digitais e startups de tecnologia.',
            status: 'Oportunidade'
        }
    ];

    // Simple abstract world map background paths
    const worldPaths = (
        <g className="world-base">
            {/* North America */}
            <path d="M 50 50 Q 150 20 250 80 L 240 180 L 150 250 L 40 150 Z" fill="rgba(255,255,255,0.03)" />
            {/* South America */}
            <path d="M 220 280 L 330 280 L 310 480 L 210 400 Z" fill="rgba(255,255,255,0.03)" />
            {/* Europe/Asia/Africa block */}
            <path d="M 380 50 L 700 50 L 750 250 L 600 450 L 400 350 L 350 150 Z" fill="rgba(255,255,255,0.03)" />
            {/* Oceania */}
            <path d="M 650 350 L 780 350 L 760 450 L 640 420 Z" fill="rgba(255,255,255,0.03)" />
        </g>
    );

    return (
        <div className="world-map-container">
            <svg
                className="world-map-svg"
                viewBox="0 0 800 500"
                xmlns="http://www.w3.org/2000/svg"
            >
                {/* Background Grid/Globe feel */}
                <defs>
                    <radialGradient id="globeGrad" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                        <stop offset="0%" stopColor="rgba(59, 130, 246, 0.1)" />
                        <stop offset="100%" stopColor="transparent" />
                    </radialGradient>
                </defs>
                <circle cx="400" cy="250" r="240" fill="url(#globeGrad)" />

                {worldPaths}

                {/* Interactive Countries */}
                {countries.map((country) => (
                    <path
                        key={country.id}
                        d={country.path}
                        className={`map-path ${activeCountry?.id === country.id ? 'active' : ''}`}
                        onClick={() => setActiveCountry(country)}
                        onMouseEnter={() => setActiveCountry(country)} // Optional: hover to show
                    />
                ))}
            </svg>

            <div className={`map-info-card ${activeCountry ? 'visible' : ''}`}>
                {activeCountry && (
                    <>
                        <h4><FaInfoCircle /> {activeCountry.name}</h4>
                        <p>{activeCountry.info}</p>
                        <span className="info-status">{activeCountry.status}</span>
                    </>
                )}
            </div>
        </div>
    );
};

export default WorldMap;
