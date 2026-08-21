import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { 
  FileText, Bird, Egg, Box, ChartLine, History, Download, X, Info, RefreshCw 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Reports() {
  const { user } = useAuth();
  const [showModal, setShowModal] = useState(false);
  const [selectedType, setSelectedType] = useState('');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [reportsList, setReportsList] = useState([
    { id: '1', tipo: 'Gallinas', fecha: '2026-08-01T10:00:00Z', usuario: 'Administrador Sena', archivo: 'reporte-gallinas-2026-08-01.pdf' },
    { id: '2', tipo: 'Huevos', fecha: '2026-07-28T14:30:00Z', usuario: 'Diego Operario', archivo: 'reporte-huevos-2026-07-28.pdf' },
  ]);

  const reportCards = [
    { type: 'gallinas', title: 'Reporte de Gallinas', desc: 'Galpones, lotes y asignaciones', icon: <Bird className="w-8 h-8" /> },
    { type: 'huevos', title: 'Reporte de Huevos', desc: 'Inventario, clasificación y dañados', icon: <Egg className="w-8 h-8" /> },
    { type: 'insumos', title: 'Reporte de Insumos', desc: 'Inventario y movimientos de stock', icon: <Box className="w-8 h-8" /> },
    { type: 'produccion', title: 'Reporte de Producción', desc: 'Producción histórica por galpón', icon: <ChartLine className="w-8 h-8" /> },
    { type: 'historial', title: 'Historial General', desc: 'Todas las operaciones de la granja', icon: <History className="w-8 h-8" /> },
  ];

  const abrirModalReporte = (type) => {
    setSelectedType(type);
    setShowModal(true);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 800);
  };

  const getModalTitle = () => {
    const card = reportCards.find(c => c.type === selectedType);
    return card ? card.title : 'General';
  };

  const getModalIcon = () => {
    const card = reportCards.find(c => c.type === selectedType);
    return card ? card.icon : <FileText className="w-8 h-8" />;
  };

  const generateReport = () => {
    setSaving(true);
    setTimeout(() => {
      // Simulate file download
      const element = document.createElement("a");
      const file = new Blob([`Reporte de ${getModalTitle()}\nGenerado por: ${user?.nombre || 'Usuario'}\nFecha: ${new Date().toLocaleString()}\nDatos simulados en CSV/PDF.`], {type: 'text/plain'});
      element.href = URL.createObjectURL(file);
      element.download = `reporte-${selectedType}-${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);

      // Add to list
      const newReport = {
        id: 'rep_' + Date.now(),
        tipo: selectedType.charAt(0).toUpperCase() + selectedType.slice(1),
        fecha: new Date().toISOString(),
        usuario: user?.nombre || 'Usuario',
        archivo: `reporte-${selectedType}-${new Date().toISOString().split('T')[0]}.csv`
      };
      setReportsList(prev => [newReport, ...prev]);

      setSaving(false);
      setShowModal(false);
      alert('Reporte generado y descargado exitosamente.');
    }, 1200);
  };

  return (
    <div className="space-y-8">
      {/* Module Header */}
      <div className="flex bg-white p-6 rounded-2xl border border-slate-100 shadow-sm items-center gap-4">
        <div className="w-12 h-12 bg-[#39A900]/10 text-[#39A900] rounded-xl flex items-center justify-center font-bold text-xl">
          <FileText className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-black text-slate-800">Generador de Reportes</h2>
          <p className="text-slate-500 text-sm mt-0.5">Genera, previsualiza y exporta informes del sistema en PDF o Excel</p>
        </div>
      </div>

      {/* Report Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reportCards.map((card) => (
          <div 
            key={card.type}
            onClick={() => abrirModalReporte(card.type)}
            className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col items-center text-center justify-center group"
          >
            <div className="w-16 h-16 rounded-full bg-[#39A900]/5 text-[#39A900] flex items-center justify-center mb-4 transition-colors group-hover:bg-[#39A900] group-hover:text-white">
              {card.icon}
            </div>
            <h3 className="text-base font-bold text-slate-800">{card.title}</h3>
            <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{card.desc}</p>
          </div>
        ))}
      </div>

      {/* Historial de Reportes Generados */}
      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
        <h3 className="text-lg font-bold text-slate-800">Reportes Recientes Generados</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-400 uppercase tracking-wider">
                <th className="px-4 py-3">Fecha Generación</th>
                <th className="px-4 py-3">Tipo de Reporte</th>
                <th className="px-4 py-3">Generado Por</th>
                <th className="px-4 py-3">Nombre del Archivo</th>
                <th className="px-4 py-3 text-center">Descargar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {reportsList.map((rep) => (
                <tr key={rep.id} className="hover:bg-slate-50/50">
                  <td className="px-4 py-3 text-slate-500">{new Date(rep.fecha).toLocaleString()}</td>
                  <td className="px-4 py-3 font-semibold">{rep.tipo}</td>
                  <td className="px-4 py-3">{rep.usuario}</td>
                  <td className="px-4 py-3 text-slate-500 font-mono text-xs">{rep.archivo}</td>
                  <td className="px-4 py-3 text-center">
                    <button 
                      onClick={() => {
                        alert(`Descargando copia del archivo: ${rep.archivo}`);
                      }}
                      className="p-1.5 text-[#39A900] bg-[#39A900]/10 hover:bg-[#39A900]/20 rounded-lg transition-colors"
                    >
                      <Download className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL PREVISUALIZACIÓN DE REPORTE */}
      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden"
            >
              <div className="bg-[#39A900] text-white p-6 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-white/20 rounded-xl">{getModalIcon()}</div>
                  <h3 className="text-lg font-bold">{getModalTitle()}</h3>
                </div>
                <button onClick={() => setShowModal(false)} className="text-white hover:bg-white/20 p-1.5 rounded-lg transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 space-y-6">
                <div className="grid grid-cols-2 gap-4 bg-slate-50 p-4 border border-slate-100 rounded-xl text-sm">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Fecha de Generación</span>
                    <span className="text-slate-800 font-semibold">{new Date().toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Generado Por</span>
                    <span className="text-slate-800 font-semibold">{user?.nombre || 'Administrador Sena'}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-bold text-slate-800">Vista Previa del Reporte</h4>
                  <div className="border border-slate-200 rounded-xl min-h-[150px] bg-slate-50 flex items-center justify-center text-center p-6">
                    {loading ? (
                      <div className="space-y-2">
                        <RefreshCw className="w-6 h-6 text-[#39A900] animate-spin mx-auto" />
                        <span className="text-xs text-slate-500 font-semibold block">Generando vista previa...</span>
                      </div>
                    ) : (
                      <div className="text-slate-500 max-w-sm space-y-1.5">
                        <Info className="w-6 h-6 text-slate-400 mx-auto" />
                        <p className="text-xs font-semibold text-slate-700">La vista previa de los datos de la granja está lista.</p>
                        <p className="text-[11px] text-slate-400 leading-normal">Haga clic en el botón de abajo para compilar todos los registros del prototipo en un archivo descargable.</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex gap-3 justify-end pt-4 border-t border-slate-100">
                  <button 
                    type="button" 
                    onClick={() => setShowModal(false)}
                    className="px-4 py-2 border border-slate-200 text-slate-600 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors"
                  >
                    Cerrar
                  </button>
                  <button 
                    onClick={generateReport}
                    disabled={loading || saving}
                    className="px-5 py-2 bg-[#39A900] hover:bg-[#2d8600] disabled:opacity-50 text-white rounded-xl text-sm font-semibold shadow-md shadow-[#39A900]/25 transition-all flex items-center gap-1.5"
                  >
                    <Download className="w-4 h-4" />
                    {saving ? 'Procesando...' : 'Guardar y Generar PDF/Excel'}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
