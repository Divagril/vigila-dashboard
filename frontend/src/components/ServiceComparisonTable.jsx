// frontend/src/components/ServiceComparisonTable.jsx
import React from 'react';
import '../../src/styles/dashboard.css'; // Para reutilizar algunos estilos como .chart-box

const ServiceComparisonTable = () => {
  const services = [
    {
      aws: 'Amazon Cognito (Autenticación)',
      alternative: 'Firebase Authentication',
      description: 'Gestión de usuarios (registro, login, recuperación de contraseña). Gratis para 10k autenticaciones/mes.',
      link: 'https://firebase.google.com/docs/auth'
    },
    {
      aws: 'Amazon DynamoDB (Base de datos NoSQL)',
      alternative: 'Firebase Firestore',
      description: 'Base de datos NoSQL en tiempo real para metadatos. Gratis para 1GB, 50k lecturas/día, 20k escrituras/día.',
      link: 'https://firebase.google.com/docs/firestore'
    },
    {
      aws: 'Amazon S3 (Almacenamiento de objetos)',
      alternative: 'Firebase Storage',
      description: 'Almacenamiento de archivos (ej. videos). Gratis para 5GB, 1GB de descarga/día, 20k cargas/día.',
      link: 'https://firebase.google.com/docs/storage'
    },
    {
      aws: 'AWS Lambda (Funciones sin servidor)',
      alternative: 'Vercel Serverless Functions',
      description: 'Ejecución de código de backend. Gratis para 1M invocaciones/mes, 100 GB de ancho de banda.',
      link: 'https://vercel.com/docs/functions/overview'
    },
    {
      aws: 'AWS AppSync (API GraphQL)',
      alternative: 'Vercel Serverless Functions (API REST)',
      description: 'Punto de conexión API entre frontend y servicios de backend. Gratis con Vercel Functions.',
      link: 'https://vercel.com/docs/functions/overview'
    },
    {
      aws: 'AWS Amplify (Hosting Frontend)',
      alternative: 'Vercel Hosting',
      description: 'Alojamiento para tu aplicación React. Gratis con dominio Vercel, CDN global, 100 GB de ancho de banda.',
      link: 'https://vercel.com/pricing'
    },
  ];

  return (
    <div className="chart-box" style={{ maxWidth: '100%', margin: '2rem auto' }}>
      <h3 style={{ marginBottom: '1.5rem', color: '#1a2c4e', textAlign: 'center' }}>
        🚀 Comparativa de Servicios: AWS vs. Alternativas Gratuitas
      </h3>
      <p style={{ textAlign: 'center', color: '#606770', marginBottom: '1.5rem' }}>
        Para una implementación inicial sin costos de tarjeta, estas son las opciones recomendadas:
      </p>
      <div style={{ overflowX: 'auto', width: '100%' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '700px' }}>
          <thead>
            <tr style={{ backgroundColor: '#e9ebee', borderBottom: '2px solid #ddd' }}>
              <th style={{ padding: '12px 15px', textAlign: 'left', border: '1px solid #eee' }}>Servicio AWS (Referencia)</th>
              <th style={{ padding: '12px 15px', textAlign: 'left', border: '1px solid #eee' }}>Alternativa Gratuita</th>
              <th style={{ padding: '12px 15px', textAlign: 'left', border: '1px solid #eee' }}>Descripción y Optimización (Free Tier)</th>
            </tr>
          </thead>
          <tbody>
            {services.map((service, index) => (
              <tr key={index} style={{ borderBottom: '1px solid #eee', backgroundColor: index % 2 === 0 ? '#fcfdff' : '#ffffff' }}>
                <td style={{ padding: '12px 15px', border: '1px solid #eee', fontWeight: 'bold' }}>{service.aws}</td>
                <td style={{ padding: '12px 15px', border: '1px solid #eee' }}>
                  <a href={service.link} target="_blank" rel="noopener noreferrer" style={{ color: '#007bff', textDecoration: 'none' }}>
                    {service.alternative}
                  </a>
                </td>
                <td style={{ padding: '12px 15px', border: '1px solid #eee', fontSize: '0.9em', color: '#555' }}>{service.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ServiceComparisonTable;