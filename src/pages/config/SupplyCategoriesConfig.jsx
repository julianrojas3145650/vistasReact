import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { ArrowLeft, Plus, Edit2, Trash2, Tags, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export default function SupplyCategoriesConfig() {
  const { canWrite } = useAuth();
  const [categories, setCategories] = useState([
    { id: 'c1', nombre: 'Alimentos', desc: 'Silos de concentrado, maíz molido y mezclas de nutrición.' },
    { id: 'c2', nombre: 'Herramientas', desc: 'Bebederos, comederos, palas, bombillos calefactores.' },
    { id: 'c3', nombre: 'Medicamentos', desc: 'Antibióticos, vacunas, vitaminas y desparasitantes.' },
    { id: 'c4', nombre: 'Limpieza', desc: 'Yodo, cal, cloro, desinfectantes industriales para galpón.' },
    { id: 'c5', nombre: 'Otros', desc: 'Insumos varios no categorizados.' }
  ]);

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedCat, setSelectedCat] = useState(null);
  const [nombre, setNombre] = useState('');
  const [desc, setDesc] = useState('');

  const handleOpenModal = (cat = null) => {
    if (cat) {
      setSelectedCat(cat);
      setNombre(cat.nombre);
      setDesc(cat.desc);
    } else {
      setSelectedCat(null);
      setNombre('');
      setDesc('');
    }
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!canWrite()) return alert('Visitantes no pueden modificar datos.');

    if (selectedCat) {
      setCategories(prev => prev.map(c => c.id === selectedCat.id ? { ...c, nombre, desc } : c));
    } else {
      setCategories(prev => [...prev, { id: 'c_' + Date.now(), nombre, desc }]);
    }
    setModalOpen(false);
  };

  const handleDelete = (id) => {
    if (!canWrite()) return;
    if (confirm('¿Eliminar esta categoría? Todos los insumos asociados quedarán huérfanos.')) {
      setCategories(prev => prev.filter(c => c.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm justify-between">
        <div className="flex items-center gap-3">
          <Link to="/config" className="p-2 hover:bg-slate-50 border border-slate-100 rounded-lg text-slate-500 hover:text-slate-800">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h2 className="text-xl font-bold text-slate-800">Categorías de Insumos</h2>
            <p className="text-slate-500 text-xs mt-0.5">Controla la clasificación lógica de inventarios y suministros</p>
          </div>
        </div>

        {canWrite() && (
          <button 
            onClick={() => handleOpenModal()}
            className="flex items-center gap-2 px-4 py-2 bg-[#39A900] hover:bg-[#2d8600] text-white rounded-xl shadow-md font-semibold text-xs transition-all"
          >
            <Plus className="w-4 h-4" /> Crear Categoría
          </button>
        )}
      </div>

      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50/70 border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
              <th className="px-6 py-4">Categoría</th>
              <th className="px-6 py-4">Descripción General</th>
              <th className="px-6 py-4 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {categories.map((c) => (
              <tr key={c.id} className="hover:bg-slate-50/50">
                <td className="px-6 py-4 font-semibold text-slate-800 flex items-center gap-2">
                  <Tags className="w-4 h-4 text-[#39A900]" />
                  {c.nombre}
                </td>
                <td className="px-6 py-4 text-slate-500">{c.desc}</td>
                <td className="px-6 py-4 text-center">
                  {canWrite() ? (
                    <div className="flex justify-center items-center gap-1.5">
                      <button 
                        onClick={() => handleOpenModal(c)}
                        className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(c.id)}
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
                <h3 className="text-base font-bold">{selectedCat ? 'Editar Categoría' : 'Crear Categoría'}</h3>
                <button onClick={() => setModalOpen(false)} className="text-white hover:bg-white/20 p-1.5 rounded-lg">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                  <label className="text-xs text-slate-500 font-semibold block mb-1">Nombre Categoría</label>
                  <input 
                    type="text" required value={nombre} onChange={(e) => setNombre(e.target.value)}
                    className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none focus:border-[#39A900] text-sm"
                    placeholder="Alimentos"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-500 font-semibold block mb-1">Descripción</label>
                  <textarea 
                    required value={desc} onChange={(e) => setDesc(e.target.value)}
                    rows={3}
                    className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none focus:border-[#39A900] text-sm resize-none"
                    placeholder="Detalles sobre insumos contenidos..."
                  />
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
