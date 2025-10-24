import React, { useState, useEffect } from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart, ArcElement, Tooltip, Legend } from "chart.js";
import ChartDataLabels from 'chartjs-plugin-datalabels'; // Importa el plugin

Chart.register(ArcElement, Tooltip, Legend, ChartDataLabels); // Registra el plugin

// Datos iniciales para el ciclo de vida de datos en S3
const INITIAL_S3_DATA = [60, 25, 15]; // S3 Standard, S3 IA, Glacier

export default function Storage() {
  const [s3Data, setS3Data] = useState(INITIAL_S3_DATA);

  useEffect(() => {
    setS3Data(INITIAL_S3_DATA);
  }, []);

  const handleOptimizeArchiving = () => {
    setS3Data([30, 30, 40]);
  };

  const handleInfrequentAccess = () => {
    setS3Data([40, 50, 10]);
  };

  const handleHighAvailability = () => {
    setS3Data([75, 15, 10]);
  };

  const handleReset = () => {
    setS3Data(INITIAL_S3_DATA);
  };

  const data = {
    labels: ["S3 Standard", "S3 IA", "Glacier"],
    datasets: [
      {
        label: "Ciclo de vida de datos en S3",
        data: s3Data,
        backgroundColor: ["#FF6384", "#36A2EB", "#FFCE56"],
        hoverOffset: 8,
      },
    ],
  };

  const options = {
    plugins: {
      legend: { position: "bottom" },
      title: {
        display: true,
        text: 'Ciclo de vida de datos en S3',
        font: {
          size: 16,
        },
      },
      datalabels: { // Configuración del plugin datalabels
        color: '#fff', // Color del texto de la etiqueta
        font: {
          weight: 'bold',
          size: 14,
        },
        formatter: (value, context) => {
          // Calcula el porcentaje de cada segmento
          const total = context.dataset.data.reduce((sum, current) => sum + current, 0);
          const percentage = (value / total * 100).toFixed(0);
          return percentage + '%';
        }
      }
    },
    cutout: "65%",
  };

  return (
    <div className="chart-box">
      <h3>🗄️ Ciclo de vida de datos en S3</h3>
      <Doughnut data={data} options={options} />
      <div className="chart-filters">
        <button onClick={handleHighAvailability} className="filter-button">Alta Disponibilidad</button>
        <button onClick={handleInfrequentAccess} className="filter-button">Acceso Infrecuente</button>
        <button onClick={handleOptimizeArchiving} className="filter-button">Optimizar Archivo</button>
        <button onClick={handleReset} className="filter-button reset-button">Reiniciar</button>
      </div>
    </div>
  );
}