import React from 'react';
import { useDashboard } from '../hooks/useDashboard';
import { Egg, Bird, Layers, BarChart3, Warehouse, Box, RefreshCw } from 'lucide-react';
import { 
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, 
  PieChart, Pie, Cell, LineChart, Line, CartesianGrid 
} from 'recharts';

export default function Dashboard() {
  const { stats, loading, refreshDashboard } = useDashboard();

  const cardsData = [
    { label: 'Huevos', value: stats.totals.huevos, subtext: 'Cantidad de huevos', icon: <Egg className="w-7 h-7" />, color: 'from-amber-500 to-orange-600', shadow: 'shadow-orange-500/20' },
    { label: 'Gallinas', value: stats.totals.gallinas, subtext: 'Total de gallinas', icon: <Bird className="w-7 h-7" />, color: 'from-green-500 to-emerald-600', shadow: 'shadow-emerald-500/20' },
    { label: 'Lotes', value: stats.totals.lotes, subtext: 'Lotes activos', icon: <Layers className="w-7 h-7" />, color: 'from-purple-500 to-indigo-600', shadow: 'shadow-indigo-500/20' },
    { label: 'Clasificación', value: stats.totals.clasificados, subtext: 'Huevos clasificados', icon: <BarChart3 className="w-7 h-7" />, color: 'from-blue-500 to-sky-600', shadow: 'shadow-sky-500/20' },
    { label: 'Galpones', value: stats.totals.galpones, subtext: 'Total galpones', icon: <Warehouse className="w-7 h-7" />, color: 'from-cyan-500 to-teal-600', shadow: 'shadow-teal-500/20' },
    { label: 'Insumos', value: stats.totals.insumos, subtext: 'Insumos registrados', icon: <Box className="w-7 h-7" />, color: 'from-pink-500 to-rose-600', shadow: 'shadow-rose-500/20' },
  ];

  const PIE_COLORS = ['#3b82f6', '#10b981', '#a855f7', '#f97316', '#ec4899'];
  const CHICKEN_COLORS = ['#10b981', '#ef4444'];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">Inicio</h2>
          <p className="text-slate-500 text-sm mt-0.5">Resumen de estadísticas del sistema avícola y producción en tiempo real</p>
        </div>
        <button 
          onClick={refreshDashboard}
          disabled={loading}
          className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 text-slate-700 hover:text-[#39A900] hover:border-[#39A900]/30 rounded-xl shadow-sm hover:shadow active:scale-[0.98] transition-all font-semibold text-sm disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          {loading ? 'Cargando...' : 'Actualizar'}
        </button>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cardsData.map((card, idx) => (
          <div 
            key={idx}
            className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex items-center gap-5"
          >
            <div className={`w-14 h-14 rounded-xl bg-gradient-to-tr ${card.color} text-white flex items-center justify-center shadow-lg ${card.shadow}`}>
              {card.icon}
            </div>
            <div className="flex-1">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">{card.label}</span>
              <span className="text-3xl font-extrabold text-slate-800 leading-tight block mt-0.5">{card.value.toLocaleString()}</span>
              <span className="text-xs text-slate-500 mt-1 block">{card.subtext}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Graphics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Chart 1: Clasificación de Huevos (Barras) */}
        <div className="bg-white p-6 border border-slate-100 rounded-2xl shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6 pb-2 border-b border-slate-100">
            Reporte de Clasificación de Huevos
          </h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.charts.huevosPorTipo} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} />
                <Tooltip cursor={{ fill: '#f8fafc' }} />
                <Bar dataKey="value" name="Cantidad" fill="#39A900" radius={[6, 6, 0, 0]}>
                  {stats.charts.huevosPorTipo.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={['#a855f7', '#10b981', '#34d399', '#facc15', '#f97316', '#ef4444'][index % 6]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Clasificación de Insumos (Dona) */}
        <div className="bg-white p-6 border border-slate-100 rounded-2xl shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6 pb-2 border-b border-slate-100">
            Tipos de Insumos
          </h3>
          <div className="h-80 w-full flex items-center">
            <div className="w-2/3 h-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stats.charts.insumosPorCategoria}
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={90}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {stats.charts.insumosPorCategoria.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-1/3 flex flex-col gap-2">
              {stats.charts.insumosPorCategoria.map((entry, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: PIE_COLORS[index % PIE_COLORS.length] }}></div>
                  <div className="text-xs font-semibold text-slate-700">
                    <span className="block font-bold">{entry.value.toLocaleString()} kg/ud</span>
                    <span className="text-[10px] text-slate-400 font-medium block">{entry.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Chart 3: Producción de Huevos (Línea) */}
        <div className="bg-white p-6 border border-slate-100 rounded-2xl shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6 pb-2 border-b border-slate-100">
            Producción de Huevos
          </h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={stats.charts.produccionPorDia} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="produccion" 
                  name="Producción" 
                  stroke="#39A900" 
                  strokeWidth={3} 
                  dot={{ r: 5, strokeWidth: 2, fill: '#fff' }} 
                  activeDot={{ r: 7 }} 
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4: Estado de Gallinas (Torta) */}
        <div className="bg-white p-6 border border-slate-100 rounded-2xl shadow-sm">
          <h3 className="text-lg font-bold text-slate-800 mb-6 pb-2 border-b border-slate-100">
            Estado de Gallinas
          </h3>
          <div className="h-80 w-full flex items-center">
            <div className="w-2/3 h-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={stats.charts.estadoGallinas}
                    cx="50%"
                    cy="50%"
                    outerRadius={90}
                    dataKey="value"
                    labelLine={false}
                  >
                    {stats.charts.estadoGallinas.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={CHICKEN_COLORS[index % CHICKEN_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-1/3 flex flex-col gap-4">
              {stats.charts.estadoGallinas.map((entry, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: CHICKEN_COLORS[index % CHICKEN_COLORS.length] }}></div>
                  <div className="text-xs font-semibold text-slate-700">
                    <span className="block text-sm font-bold">{entry.value.toLocaleString()} aves</span>
                    <span className="text-[10px] text-slate-400 font-medium block uppercase">{entry.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
