import { useState, useEffect } from 'react';

export function useDashboard() {
  const [stats, setStats] = useState({
    totals: {
      huevos: 48500,
      gallinas: 3450,
      lotes: 8,
      clasificados: 46200,
      galpones: 6,
      insumos: 24,
    },
    charts: {
      huevosPorTipo: [
        { name: 'Jumbo', value: 5200 },
        { name: 'AAA', value: 12500 },
        { name: 'AA', value: 15400 },
        { name: 'A', value: 8300 },
        { name: 'B', value: 4100 },
        { name: 'C', value: 1000 },
      ],
      insumosPorCategoria: [
        { name: 'Alimento', value: 12500 },
        { name: 'Herramientas', value: 45 },
        { name: 'Medicamentos', value: 320 },
        { name: 'Limpieza', value: 180 },
        { name: 'Otros', value: 90 },
      ],
      produccionPorDia: [
        { name: 'Lun', produccion: 1200 },
        { name: 'Mar', produccion: 1350 },
        { name: 'Mié', produccion: 1100 },
        { name: 'Jue', produccion: 1450 },
        { name: 'Vie', produccion: 1300 },
        { name: 'Sáb', produccion: 1500 },
        { name: 'Dom', produccion: 1400 },
      ],
      estadoGallinas: [
        { name: 'Activas', value: 3450 },
        { name: 'Muertas/Finalizadas', value: 120 },
      ],
    }
  });

  const [loading, setLoading] = useState(false);

  const refreshDashboard = () => {
    setLoading(true);
    setTimeout(() => {
      // Simulate minor variations to show responsiveness
      setStats(prev => ({
        totals: {
          ...prev.totals,
          huevos: prev.totals.huevos + Math.floor(Math.random() * 50),
          clasificados: prev.totals.clasificados + Math.floor(Math.random() * 40),
        },
        charts: {
          ...prev.charts,
          produccionPorDia: prev.charts.produccionPorDia.map(d => ({
            ...d,
            produccion: d.produccion + Math.floor(Math.random() * 20 - 10)
          }))
        }
      }));
      setLoading(false);
    }, 500);
  };

  return { stats, loading, refreshDashboard };
}
