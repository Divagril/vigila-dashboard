import React from 'react';
import '../styles/roadmap.css'; // Importa el CSS del roadmap

const phasesData = [
  { id: '1', name: 'Análisis y Diagnóstico', description: 'Evaluación inicial de la infraestructura actual para identificar cuellos de botella, riesgos de seguridad y oportunidades de optimización de costos y rendimiento.' },
  { id: '2', name: 'Diseño de la Solución', description: 'Definición de la arquitectura de la solución optimizada, incluyendo la selección de servicios AWS, estrategias de seguridad, planes de costos y diseño de la base de datos y almacenamiento.' },
  { id: '3', name: 'Implementación', description: 'Despliegue de la infraestructura optimizada en AWS, configuración de los servicios, migración de datos y aplicación de las mejores prácticas de seguridad y rendimiento.' },
  { id: '4', name: 'Pruebas y Despliegue', description: 'Realización de pruebas exhaustivas para validar la funcionalidad, el rendimiento y la seguridad del nuevo sistema. Despliegue final en un entorno de producción estable.' },
  { id: '5', name: 'Monitorización Continua', description: 'Establecimiento de herramientas de monitorización y alertas para supervisar el rendimiento, la seguridad y los costos de forma proactiva, asegurando la optimización a largo plazo y la detección temprana de problemas.' },
];

const Roadmap = ({ activePhase, onPhaseClick }) => {
  const currentPhaseDetails = phasesData.find(p => p.name === activePhase);

  return (
    <div className="roadmap-container">
      <h2 className="roadmap-title">Hoja de Ruta del Proyecto de Optimización</h2>
      <p className="roadmap-main-description">Explora las fases del proyecto para entender el proceso de optimización.</p>

      <div className="phases-nav">
        {phasesData.map((phase, index) => (
          <div
            key={phase.id}
            className={`phase-item ${activePhase === phase.name ? 'active' : ''}`}
            onClick={() => onPhaseClick(phase.name)}
          >
            <div className="phase-circle">
                <span className="phase-number">{phase.id}</span>
            </div>
            <p className="phase-name">{phase.name}</p>
          </div>
        ))}
      </div>

      {currentPhaseDetails && (
        <div className="selected-phase-info">
          <h3>Fase {currentPhaseDetails.id}: {currentPhaseDetails.name}</h3>
          <p>{currentPhaseDetails.description}</p>
        </div>
      )}
    </div>
  );
};

export default Roadmap;