import React from "react";

// Datos estáticos que simulan la respuesta de una API
const securityData = {
  before: [
    "❌ Puertos SSH/RDP abiertos al público.",
    "❌ Claves de acceso IAM expuestas en código.",
    "❌ Buckets S3 con configuración de acceso pública.",
    "❌ Sin un plan automatizado de parches.",
  ],
  after: [
    "✅ Acceso a instancias solo a través de Session Manager.",
    "✅ Uso de Roles de Instancia EC2 para permisos.",
    "✅ Bloqueo de todo el acceso público a buckets S3.",
    "✅ Parches de seguridad críticos aplicados automáticamente con Patch Manager.",
  ],
};

// Aceptar la prop className
export default function Security({ className }) {
  // Simulación de datos cargados
  const data = securityData;

  if (!data) return <p>Cargando datos de seguridad...</p>;

  return (
    // Aplicar la clase recibida
    <div className={`security-box ${className || ''}`}>
      <div className="column">
        <h3>🔒 Antes</h3>
        <ul>
          {data.before.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
      <div className="column">
        <h3>✅ Después</h3>
        <ul>
          {data.after.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}