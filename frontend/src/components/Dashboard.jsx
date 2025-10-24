import React, { useState } from "react";

// Importa los componentes hijos
import Security from "./Security.jsx";
import Performance from "./Performance.jsx";
import Storage from "./Storage.jsx";
import Cost from "./Cost.jsx";
import CameraPlayer from "./CameraPlayer.jsx";
import Roadmap from "./Roadmap.jsx"; // Importado el nuevo componente Roadmap

// Importa el CSS
import "../styles/dashboard.css";
import "../styles/roadmap.css"; // Importado el CSS para el roadmap

// --- ¡SOLUCIÓN FINAL! Usamos URLs directas desde la carpeta `public` ---
// Ya no necesitamos importar los videos con "import videoCam1 from ...".
const cameraFeeds = [
  { name: "Entrada Principal", url: "/videos/cam1.mp4" },
  { name: "Estacionamiento", url: "/videos/cam2.mp4" },
  { name: "Recepción", "url": "/videos/cam3.mp4" },
  { name: "Pasillo B", url: "/videos/cam4.mp4" },
];

const securityReport = {
  summary: "Se encontraron 3 hallazgos críticos y 8 importantes.",
  findings: [
    { id: "IAM-001", severity: "Crítico", description: "El usuario root tiene claves de acceso activas." },
    { id: "S3-004", severity: "Crítico", description: "Bucket S3 'vigila-recordings' es de acceso público." },
    { id: "EC2-010", severity: "Importante", description: "Grupo de seguridad permite acceso SSH (puerto 22) desde cualquier IP." },
  ],
};

// --- COMPONENTE PRINCIPAL ---
export default function Dashboard() {
  const [pocState, setPocState] = useState({ isVisible: false, key: 0 });
  // Estado para la fase activa de la hoja de ruta, inicialmente 'Análisis y Diagnóstico'
  const [activePhase, setActivePhase] = useState('Análisis y Diagnóstico');

  const handleTogglePoc = () => {
    setPocState(prevState => ({
      isVisible: !prevState.isVisible,
      key: !prevState.isVisible ? prevState.key + 1 : prevState.key
    }));
  };

  const handlePhaseClick = (phaseName) => {
    setActivePhase(phaseName);
    // Resetear el estado del POC al cambiar de fase, a menos que sea una fase donde el POC es relevante
    if (!['Pruebas y Despliegue', 'Monitorización Continua'].includes(phaseName)) {
        setPocState({ isVisible: false, key: 0 });
    }
  };

  // Función para renderizar el contenido de la fase activa
  const renderPhaseContent = () => {
    switch (activePhase) {
      case 'Análisis y Diagnóstico':
        return (
          <>
            <section className="dashboard-section">
              <h2 className="section-title">
                <span role="img" aria-label="icon">🔍</span> Contexto Actual y Puntos Críticos
              </h2>
              <div className="section-content">
                <p className="section-description">
                  En esta fase inicial, se realiza una evaluación exhaustiva de la infraestructura actual de videovigilancia en AWS. El objetivo es identificar los principales desafíos, cuellos de botella, riesgos de seguridad y oportunidades de mejora en costos y rendimiento.
                </p>
                <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'center' }}>
                    <Cost initialView="before" className="cost-chart-full-width" />
                </div>
                <h4 className="section-title">Hallazgos Iniciales de Seguridad</h4>
                <div className="security-report">
                    <p><strong>Resumen:</strong> {securityReport.summary} (Estado inicial)</p>
                    <ul>
                    {securityReport.findings.slice(0, 2).map((finding) => (
                        <li key={finding.id} className={`severity-${finding.severity.toLowerCase()}`}>
                        <strong>[{finding.severity}] {finding.id}:</strong> {finding.description}
                        </li>
                    ))}
                    </ul>
                </div>
              </div>
            </section>
          </>
        );
      case 'Diseño de la Solución':
        return (
          <>
            <section className="dashboard-section">
              <h2 className="section-title">
                <span role="img" aria-label="icon">💡</span> Planificación y Estrategias de Optimización
              </h2>
              <div className="section-content">
                <p className="section-description">
                  Se define la arquitectura de la solución optimizada, incluyendo la selección de servicios AWS, la elaboración de políticas de seguridad robustas y la planificación de estrategias para maximizar el ahorro de costos y mejorar el rendimiento.
                </p>
                {/* Cost Component: ensure it's large and centered */}
                <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'center' }}>
                  <Cost className="cost-chart-full-width" />
                </div>
                {/* Security Component: now also needs to be large and centered, below Cost */}
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                  <Security className="cost-chart-full-width" /> {/* Reutilizando la clase para ancho completo */}
                </div>
              </div>
            </section>
          </>
        );
      case 'Implementación':
        return (
          <>
            <section className="dashboard-section">
              <h2 className="section-title">
                <span role="img" aria-label="icon">🛠️</span> Ejecución y Configuración
              </h2>
              <div className="section-content">
                <p className="section-description">
                  En esta etapa, se lleva a cabo la configuración y el despliegue de todas las soluciones planificadas. Esto incluye la aplicación de las mejores prácticas de AWS para asegurar un rendimiento óptimo, el refuerzo de la seguridad y la eficiencia de costos.
                </p>
                {/* Cost: In its own centered, wide container */}
                <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'center' }}>
                  <Cost className="cost-chart-full-width" />
                </div>
                {/* Security: In its own centered, wide container below Cost */}
                <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'center' }}>
                  <Security className="cost-chart-full-width" />
                </div>
                {/* Performance and Storage remain side-by-side in their chart-section */}
                <div className="chart-section" style={{marginTop: '2rem'}}>
                  <Performance />
                  <Storage />
                </div>
              </div>
            </section>
          </>
        );
      case 'Pruebas y Despliegue':
        return (
          <>
            <section className="dashboard-section">
              <h2 className="section-title">
                <span role="img" aria-label="icon">✅</span> Validación y Puesta en Marcha
              </h2>
              <div className="section-content">
                <p className="section-description">
                  Antes de la puesta en producción final, se realizan pruebas exhaustivas para validar que todos los componentes funcionen según lo esperado, que el sistema sea robusto, eficiente y cumpla con los requisitos de seguridad.
                </p>
                <button className="poc-button" onClick={handleTogglePoc}>
                  {pocState.isVisible ? "Ocultar Simulación en Vivo" : "▶️ Iniciar Simulación en Vivo"}
                </button>

                {pocState.isVisible && (
                  <div className="vigilancia-container" key={pocState.key}>
                    <h4>📹 Panel de Cámaras en Tiempo Real (Rendimiento Óptimo)</h4>
                    <div className="cameras-grid">
                      {cameraFeeds.map((camera, index) => (
                        <CameraPlayer key={index} camera={camera} index={index} />
                      ))}
                    </div>
                    <h4>🛡️ Reporte de Detección de Amenazas (Simulación de GuardDuty)</h4>
                    <div className="security-report">
                      <p><strong>Resumen:</strong> {securityReport.summary}</p>
                      <ul>
                        {securityReport.findings.map((finding) => (
                          <li key={finding.id} className={`severity-${finding.severity.toLowerCase()}`}>
                            <strong>[{finding.id}] {finding.id}:</strong> {finding.description}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
                <div className="chart-section" style={{marginTop: '2rem'}}>
                  <Performance />
                  <Storage />
                </div>
              </div>
            </section>
          </>
        );
      case 'Monitorización Continua':
        return (
          <>
            <section className="dashboard-section">
              <h2 className="section-title">
                <span role="img" aria-label="icon">📊</span> Mantenimiento y Optimización Proactiva
              </h2>
              <div className="section-content">
                <p className="section-description">
                  Una vez desplegado, el sistema se mantiene bajo vigilancia constante. Se utilizan herramientas de monitorización para asegurar su funcionamiento óptimo, identificar nuevas oportunidades de mejora y responder proactivamente a cualquier incidente de seguridad o rendimiento.
                </p>
                 <button className="poc-button" onClick={handleTogglePoc}>
                  {pocState.isVisible ? "Ocultar Monitorización" : "▶️ Iniciar Monitorización"}
                </button>
                {pocState.isVisible && (
                  <div className="vigilancia-container" key={pocState.key}>
                    <h4>📹 Panel de Cámaras en Tiempo Real (Operación 24/7)</h4>
                    <div className="cameras-grid">
                      {cameraFeeds.map((camera, index) => (
                        <CameraPlayer key={index} camera={camera} index={index} />
                      ))}
                    </div>
                    <h4>🛡️ Detección y Reporte de Amenazas en Tiempo Real</h4>
                    <div className="security-report">
                      <p><strong>Resumen:</strong> {securityReport.summary} (Actualizado constantemente)</p>
                      <ul>
                        {securityReport.findings.map((finding) => (
                          <li key={finding.id} className={`severity-${finding.severity.toLowerCase()}`}>
                            <strong>[{finding.id}] {finding.id}:</strong> {finding.description}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '2rem' }}>
                  <Cost className="cost-chart-full-width" />
                </div>
                <div className="chart-section">
                  <Performance />
                  <Storage />
                </div>
              </div>
            </section>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>📊 VIGILA | Plan de Optimización AWS</h1>
        <p>Transformando la Infraestructura de Videovigilancia en la Nube</p>
      </header>

      {/* Componente Hoja de Ruta */}
      <Roadmap activePhase={activePhase} onPhaseClick={handlePhaseClick} />

      {/* Contenido dinámico según la fase activa */}
      {renderPhaseContent()}

    </div>
  );
}