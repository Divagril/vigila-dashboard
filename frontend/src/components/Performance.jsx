import React, { useState, useEffect } from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart, ArcElement, Tooltip, Legend } from "chart.js";
import ChartDataLabels from 'chartjs-plugin-datalabels'; // Importa el plugin

Chart.register(ArcElement, Tooltip, Legend, ChartDataLabels); // Registra el plugin

// Datos iniciales para la distribución de carga de RDS
const INITIAL_RDS_DATA = [45, 30, 25]; // Réplica 1, Réplica 2, Réplica 3

export default function Performance() {
  const [rdsData, setRdsData] = useState(INITIAL_RDS_DATA);

  useEffect(() => {
    setRdsData(INITIAL_RDS_DATA);
  }, []);

  const handleBalancedLoad = () => {
    setRdsData([33, 34, 33]);
  };

  const handlePriorityReplica1 = () => {
    setRdsData([60, 20, 20]);
  };

  const handlePriorityReplica2 = () => {
    setRdsData([20, 60, 20]);
  };

  const handleReset = () => {
    setRdsData(INITIAL_RDS_DATA);
  };

  const data = {
    labels: ["Réplica 1", "Réplica 2", "Réplica 3"],
    datasets: [
      {
        label: "Distribución de carga RDS",
        data: rdsData,
        backgroundColor: ["#4CAF50", "#FFC107", "#2196F3"],
        hoverOffset: 8,
      },
    ],
  };

  const options = {
    plugins: {
      legend: { position: "bottom" },
      title: {
        display: true,
        text: 'Distribución de carga en RDS',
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
      <h3>📈 Distribución de carga en RDS</h3>
      <Doughnut data={data} options={options} />
      <div className="chart-filters">
        <button onClick={handleBalancedLoad} className="filter-button">Balanceado</button>
        <button onClick={handlePriorityReplica1} className="filter-button">Prioridad Réplica 1</button>
        <button onClick={handlePriorityReplica2} className="filter-button">Prioridad Réplica 2</button>
        <button onClick={handleReset} className="filter-button reset-button">Reiniciar</button>
      </div>
    </div>
  );
}