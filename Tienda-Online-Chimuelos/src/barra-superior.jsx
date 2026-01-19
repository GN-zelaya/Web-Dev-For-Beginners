import React from 'react';
import './App.css';

export default function BarraSuperior() {

    return (
        <div className="barra-superior">
            <h1>Tienda Online Chimuelos</h1>
            <a href="#inicio"><img className="logo" src="https://i.imgur.com/1" alt="Logo" /></a>
            <nav className="navegacion">
                <ul>
                    <li><a href="#inicio">Inicio</a></li>
                    <li><a href="#productos">Tienda</a></li>
                    <li><a href="#contacto">Soporte</a></li>
                </ul>
            </nav>
        </div>
    );
}
