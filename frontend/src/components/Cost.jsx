import React, { useState, useEffect } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels'; // Importa el plugin

Chart.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ChartDataLabels); // Registra el plugin

// Definimos los costos iniciales fuera del componente para que no se redefinan en cada render
const INITIAL_BEFORE_COST = 5500;
const INITIAL_AFTER_COST = 2100;

const Cost = ({ initialView, className }) => {
  const [currentBeforeCost, setCurrentBeforeCost] = useState(INITIAL_BEFORE_COST);
  const [currentAfterCost, setCurrentAfterCost] = useState(INITIAL_AFTER_COST);
  const [showAllData, setShowAllData] = useState(false);

  useEffect(() => {
    setCurrentBeforeCost(INITIAL_BEFORE_COST);
    setCurrentAfterCost(INITIAL_AFTER_COST);
    setShowAllData(false);
  }, [initialView]);

  const handleApplyRightSizing = () => {
    setCurrentBeforeCost(4000); 
    setCurrentAfterCost(1800);
    setShowAllData(true);
  };

  const handleActivateAutoScaling = () => {
    setCurrentAfterCost(1500); 
    setShowAllData(true);
  };

  const handleUseSavingsPlans = () => {
    setCurrentAfterCost(1000); 
    setShowAllData(true);
  };

  const handleReset = () => {
    setCurrentBeforeCost(INITIAL_BEFORE_COST);
    setCurrentAfterCost(INITIAL_AFTER_COST);
    setShowAllData(false);
  };

  const data = {
    labels: ['Costo Mensual Estimado'],
    datasets: [
      {
        label: 'Antes de la Optimización',
        data: [currentBeforeCost], 
        backgroundColor: '#e74c3c',
        borderRadius: 4,
        hidden: initialView === 'after' && !showAllData, 
      },
      {
        label: 'Después de la Optimización',
        data: [currentAfterCost], 
        backgroundColor: '#2ecc71',
        borderRadius: 4,
        hidden: initialView === 'before' && !showAllData,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Reducción de Costos Operativos en EC2',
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
          // Mostrar el valor en dólares para todas las barras
          let label = '$' + value;
          // Si es la barra "Después de la Optimización" y hay una reducción visible
          if (context.dataset.label === 'Después de la Optimización' && currentBeforeCost > value) {
            const reduction = ((currentBeforeCost - value) / currentBeforeCost) * 100;
            if (reduction > 0) {
                label += `\n(${reduction.toFixed(0)}% menos)`; // Añadir porcentaje de reducción
            }
          }
          return label;
        },
        // Posición de la etiqueta (arriba de la barra)
        anchor: 'end', 
        align: 'end',
        offset: -20 // Pequeño offset para que no quede justo en el borde
      }
    },
    scales: {
      x: {
        grid: {
          display: false 
        },
        ticks: {
          display: true 
        },
        categoryPercentage: 0.8,
        barPercentage: 0.9,
      },
      y: {
        ticks: {
          callback: function(value) {
            return '$' + value;
          }
        },
        beginAtZero: true,
      }
    }
  };

  return (
    <div className={`chart-box ${className || ''}`}>
      <h3>💰 Ahorro en EC2 (Simulación)</h3>
      <Bar data={data} options={options} />

      <div className="chart-filters"> {/* Renombrado a chart-filters para consistencia */}
        <button onClick={handleApplyRightSizing} className="filter-button">Aplicar Right-Sizing</button>
        <button onClick={handleActivateAutoScaling} className="filter-button">Activar Auto-Scaling</button>
        <button onClick={handleUseSavingsPlans} className="filter-button">Usar Savings Plans</button>
        <button onClick={handleReset} className="filter-button reset-button">Reiniciar</button>
      </div>
    </div>
  );
};

export default Cost;