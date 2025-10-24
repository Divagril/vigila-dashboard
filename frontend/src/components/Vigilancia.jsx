import React from "react";
import ReactPlayer from "react-player";

// Datos simulados de un reporte de Prowler (alternativa a GuardDuty/Security Hub)
const securityReport = {
  summary: "Se encontraron 3 hallazgos críticos y 8 importantes.",
  findings: [
    { id: "IAM-001", severity: "Crítico", description: "El usuario root tiene claves de acceso activas." },
    { id: "S3-004", severity: "Crítico", description: "Bucket S3 'vigila-recordings' es de acceso público." },
    { id: "EC2-010", severity: "Importante", description: "Grupo de seguridad permite acceso SSH (puerto 22) desde cualquier IP." },
    { id: "RDS-002", severity: "Medio", description: "Instancia RDS no tiene la opción de 'backup retention' habilitada." },
  ],
};

export default function Vigilancia() {
  const cameraFeeds = [
    // Usamos streams públicos para la demostración
    "http://sample.vodobox.net/skate_phantom_flex_4k/skate_phantom_flex_4k.m3u8",
    "https://cph-p2p-msl.akamaized.net/hls/live/2000341/test/master.m3u8",
    "https://moctobpltc-i.akamaihd.net/hls/live/571329/eight/playlist.m3u8",
    "http://devimages.apple.com/iphone/samples/bipbop/bipbopall.m3u8"
  ];

  return (
    <div className="vigilancia-container">
      <h4>📹 Panel de Cámaras en Tiempo Real (Simulación)</h4>
      <div className="cameras-grid">
        {cameraFeeds.map((url, index) => (
          <div className="camera-feed" key={index}>
            <p>Cámara {index + 1}</p>
            <ReactPlayer
              url={url}
              playing={true}
              muted={true}
              width="100%"
              height="100%"
              controls={false}
            />
          </div>
        ))}
      </div>
      <h4>🛡️ Reporte de Seguridad (Simulado con Prowler)</h4>
      <div className="security-report">
        <p><strong>Resumen:</strong> {securityReport.summary}</p>
        <ul>
          {securityReport.findings.map((finding) => (
            <li key={finding.id}>
              <span className={`severity-${finding.severity.toLowerCase()}`}>
                [{finding.severity}]
              </span>{" "}
              <strong>{finding.id}:</strong> {finding.description}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}