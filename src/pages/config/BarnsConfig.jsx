import React, { useState } from 'react';
import { useFlocks } from '../../hooks/useFlocks';
import { useAuth } from '../../hooks/useAuth';
import { ArrowLeft, Plus, Edit2, Trash2, Warehouse, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export default function BarnsConfig() {
  const { barns, addBarn, updateBarn, deleteBarn } = useFlocks();
  const { canWrite } = useAuth();
  
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedBarn, setSelectedBarn] = useState(null);

  const [codigo, setCodigo] = useState('');
  const [nombre, setNombre] = useState('');
  const [capacidad, setCapacidad] = useState('');
  const [area, setArea] = useState('');

  const handleOpenModal = (b = null) => {
    if (b) {
      setSelectedBarn(b);
      setCodigo(b.codigo);
      setNombre(b.nombre);
      setCapacidad(b.capacidad_max_aves);
      setArea(b.area);
    } else {
      setSelectedBarn(null);
      setCodigo('');
      setNombre('');
      setCapacidad(500);
      setArea(80);
    }
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!canWrite()) return alert('Visitantes no pueden modificar datos.');

    const data = { codigo, nombre, capacidad_max_aves: capacidad, area };

    if (selectedBarn) {
      updateBarn(selectedBarn.id_galpon, data);
    } else {
      addBarn(data);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm justify-between">
        <div className="flex items-center gap-3">
          <Link to="/config" className="p-2 hover:bg-slate-50 border border-slate-100 rounded-lg text-slate-500 hover:text-slate-800">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h2 className="text-xl font-bold text-slate-800">Configuración de Galpones</h2>
            <p className="text-slate-500 text-xs mt-0.5">Controla la infraestructura física y el área del galpón</p>
          </div>
        </div>

        {canWrite() && (
          <button 
            onClick={() => handleOpenModal()}
            className="flex items-center gap-2 px-4 py-2 bg-[#39A900] hover:bg-[#2d8600] text-white rounded-xl shadow-md font-semibold text-xs transition-all"
          >
            <Plus className="w-4 h-4" /> Crear Galpón
          </button>
        )}
      </div>

      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50/70 border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
              <th className="px-6 py-4">Código</th>
              <th className="px-6 py-4">Nombre Galpón</th>
              <th className="px-6 py-4">Capacidad Aves</th>
              <th className="px-6 py-4">Área Física (m²)</th>
              <th className="px-6 py-4 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {barns.map((b) => (
              <tr key={b.id_galpon} className="hover:bg-slate-50/50">
                <td className="px-6 py-4 font-bold text-slate-800 flex items-center gap-2">
                  <Warehouse className="w-4 h-4 text-[#39A900]" />
                  {b.codigo}
                </td>
                <td className="px-6 py-4 font-semibold">{b.nombre}</td>
                <td className="px-6 py-4">{b.capacidad_max_aves.toLocaleString()} aves</td>
                <td className="px-6 py-4">{b.area} m²</td>
                <td className="px-6 py-4 text-center">
                  {canWrite() ? (
                    <div className="flex justify-center items-center gap-1.5">
                      <button 
                        onClick={() => handleOpenModal(b)}
                        className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => {
                          if (confirm('¿Eliminar este galpón?')) deleteBarn(b.id_galpon);
                        }}
                        className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <span className="text-slate-400 text-xs">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden"
            >
              <div className="bg-[#39A900] text-white p-6 flex justify-between items-center">
                <h3 className="text-base font-bold">{selectedBarn ? 'Editar Galpón' : 'Crear Galpón'}</h3>
                <button onClick={() => setModalOpen(false)} className="text-white hover:bg-white/20 p-1.5 rounded-lg">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                  <label className="text-xs text-slate-500 font-semibold block mb-1">Código del Galpón</label>
                  <input 
                    type="text" required value={codigo} onChange={(e) => setCodigo(e.target.value)}
                    className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none focus:border-[#39A900] text-sm"
                    placeholder="G-001"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-500 font-semibold block mb-1">Nombre</label>
                  <input 
                    type="text" required value={nombre} onChange={(e) => setNombre(e.target.value)}
                    className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none focus:border-[#39A900] text-sm"
                    placeholder="Galpón de Crianza A"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-slate-500 font-semibold block mb-1">Capacidad Máxima</label>
                    <input 
                      type="number" required value={capacidad} onChange={(e) => setCapacidad(e.target.value)}
                      className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none focus:border-[#39A900] text-sm"
                      placeholder="1000"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-500 font-semibold block mb-1">Área (m²)</label>
                    <input 
                      type="number" step="0.1" required value={area} onChange={(e) => setArea(e.target.value)}
                      className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none focus:border-[#39A900] text-sm"
                      placeholder="120"
                    />
                  </div>
                </div>

                <div className="flex gap-3 justify-end pt-4 border-t border-slate-100">
                  <button 
                    type="button" onClick={() => setModalOpen(false)}
                    className="px-4 py-2 border border-slate-200 text-slate-600 rounded-xl text-sm font-semibold hover:bg-slate-50"
                  >
                    Cancelar
                  </button>
                  <button 
                    type="submit"
                    className="px-5 py-2 bg-[#39A900] hover:bg-[#2d8600] text-white rounded-xl text-sm font-semibold"
                  >
                    Guardar
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
