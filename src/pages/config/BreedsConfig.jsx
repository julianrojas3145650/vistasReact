import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { ArrowLeft, Plus, Edit2, Trash2, Dna, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export default function BreedsConfig() {
  const { canWrite } = useAuth();
  const [breeds, setBreeds] = useState([
    { id_raza: 'r1', nombre: 'Lohmann Brown', desc: 'Línea de gallinas muy rústica, excelente ponedora de huevos marrón intenso.' },
    { id_raza: 'r2', nombre: 'Hy-Line W-36', desc: 'Producción de huevo blanco con excelente cáscara y eficiencia de alimento.' },
    { id_raza: 'r3', nombre: 'Dekalb White', desc: 'Temperamento dócil, alta persistencia de postura.' },
    { id_raza: 'r4', nombre: 'Isa Brown', desc: 'Huevo marrón de gran tamaño, muy adaptativa.' }
  ]);

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedBreed, setSelectedBreed] = useState(null);
  const [nombre, setNombre] = useState('');
  const [desc, setDesc] = useState('');

  const handleOpenModal = (breed = null) => {
    if (breed) {
      setSelectedBreed(breed);
      setNombre(breed.nombre);
      setDesc(breed.desc);
    } else {
      setSelectedBreed(null);
      setNombre('');
      setDesc('');
    }
    setModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!canWrite()) return alert('Visitantes no pueden modificar datos.');

    if (selectedBreed) {
      setBreeds(prev => prev.map(b => b.id_raza === selectedBreed.id_raza ? { ...b, nombre, desc } : b));
    } else {
      setBreeds(prev => [...prev, { id_raza: 'r_' + Date.now(), nombre, desc }]);
    }
    setModalOpen(false);
  };

  const handleDelete = (id) => {
    if (!canWrite()) return;
    if (confirm('¿Eliminar esta raza?')) {
      setBreeds(prev => prev.filter(b => b.id_raza !== id));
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
            <h2 className="text-xl font-bold text-slate-800">Razas de Gallinas</h2>
            <p className="text-slate-500 text-xs mt-0.5">Catálogo de genética avícola para asignación de lotes</p>
          </div>
        </div>

        {canWrite() && (
          <button 
            onClick={() => handleOpenModal()}
            className="flex items-center gap-2 px-4 py-2 bg-[#39A900] hover:bg-[#2d8600] text-white rounded-xl shadow-md font-semibold text-xs transition-all"
          >
            <Plus className="w-4 h-4" /> Registrar Raza
          </button>
        )}
      </div>

      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50/70 border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
              <th className="px-6 py-4">Raza</th>
              <th className="px-6 py-4">Descripción Genética</th>
              <th className="px-6 py-4 text-center">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {breeds.map((b) => (
              <tr key={b.id_raza} className="hover:bg-slate-50/50">
                <td className="px-6 py-4 font-semibold text-slate-800 flex items-center gap-2">
                  <Dna className="w-4 h-4 text-[#39A900]" />
                  {b.nombre}
                </td>
                <td className="px-6 py-4 text-slate-500">{b.desc}</td>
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
                        onClick={() => handleDelete(b.id_raza)}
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
                <h3 className="text-base font-bold">{selectedBreed ? 'Editar Raza' : 'Registrar Raza'}</h3>
                <button onClick={() => setModalOpen(false)} className="text-white hover:bg-white/20 p-1.5 rounded-lg">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                  <label className="text-xs text-slate-500 font-semibold block mb-1">Nombre de la Raza</label>
                  <input 
                    type="text" required value={nombre} onChange={(e) => setNombre(e.target.value)}
                    className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none focus:border-[#39A900] text-sm"
                    placeholder="Lohmann Brown"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-500 font-semibold block mb-1">Descripción</label>
                  <textarea 
                    required value={desc} onChange={(e) => setDesc(e.target.value)}
                    rows={3}
                    className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none focus:border-[#39A900] text-sm resize-none"
                    placeholder="Detalles sobre características..."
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
