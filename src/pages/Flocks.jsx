import React, { useState } from 'react';
import { useFlocks } from '../hooks/useFlocks';
import { useAuth } from '../hooks/useAuth';
import { 
  Plus, Search, Edit2, Trash2, ShieldAlert, Activity, Calendar, User, Tag, 
  Sparkles, X, HeartCrack, CheckCircle, ChevronLeft, ChevronRight, Eye, Bird
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Flocks() {
  const { 
    flocks, barns, breeds, history, 
    addBarn, updateBarn, deleteBarn, 
    addFlock, updateFlock, registerDeadBirds, finalizeFlock 
  } = useFlocks();
  
  const { user, canWrite } = useAuth();

  const [activeTab, setActiveTab] = useState('lotes');
  const [flockSearch, setFlockSearch] = useState('');
  const [barnSearch, setBarnSearch] = useState('');

  // Pagination states
  const [flockPage, setFlockPage] = useState(1);
  const [barnPage, setBarnPage] = useState(1);
  const [historyPage, setHistoryPage] = useState(1);
  const itemsPerPage = 5;

  // Modal states
  const [flockModalOpen, setFlockModalOpen] = useState(false);
  const [selectedFlock, setSelectedFlock] = useState(null);
  
  const [barnModalOpen, setBarnModalOpen] = useState(false);
  const [selectedBarn, setSelectedBarn] = useState(null);

  const [deadModalOpen, setDeadModalOpen] = useState(false);
  const [deadCount, setDeadCount] = useState(1);
  const [deadReason, setDeadReason] = useState('Causas naturales');
  const [deadDate, setDeadDate] = useState(new Date().toISOString().slice(0, 10));

  // Form states - Flock
  const [flockName, setFlockName] = useState('');
  const [flockQty, setFlockQty] = useState('');
  const [flockRaza, setFlockRaza] = useState('');
  const [flockGalpon, setFlockGalpon] = useState('');
  const [flockObs, setFlockObs] = useState('');
  const [flockFeed, setFlockFeed] = useState('');

  // Form states - Barn
  const [barnCode, setBarnCode] = useState('');
  const [barnName, setBarnName] = useState('');
  const [barnCapacity, setBarnCapacity] = useState('');
  const [barnArea, setBarnArea] = useState('');

  // Filters
  const filteredFlocks = flocks.filter(f => 
    f.nombre.toLowerCase().includes(flockSearch.toLowerCase()) ||
    f.raza?.nombre.toLowerCase().includes(flockSearch.toLowerCase())
  );

  const filteredBarns = barns.filter(b => 
    b.nombre.toLowerCase().includes(barnSearch.toLowerCase()) ||
    b.codigo.toLowerCase().includes(barnSearch.toLowerCase())
  );

  // Pagination helper
  const paginate = (array, page) => {
    const start = (page - 1) * itemsPerPage;
    return array.slice(start, start + itemsPerPage);
  };

  const totalFlockPages = Math.ceil(filteredFlocks.length / itemsPerPage) || 1;
  const totalBarnPages = Math.ceil(filteredBarns.length / itemsPerPage) || 1;
  const totalHistoryPages = Math.ceil(history.length / itemsPerPage) || 1;

  // Modal Open Handlers
  const handleOpenFlockModal = (flock = null) => {
    if (flock) {
      setSelectedFlock(flock);
      setFlockName(flock.nombre);
      setFlockQty(flock.total_aves);
      setFlockRaza(flock.raza?.id_raza || breeds[0]?.id_raza);
      setFlockGalpon(flock.ubicacion?.[0]?.galpon?.id_galpon || barns[0]?.id_galpon);
      setFlockObs(flock.observacion);
      setFlockFeed(flock.racion_alimento);
    } else {
      setSelectedFlock(null);
      setFlockName('');
      setFlockQty(500);
      setFlockRaza(breeds[0]?.id_raza || '');
      setFlockGalpon(barns[0]?.id_galpon || '');
      setFlockObs('');
      setFlockFeed('120g/ave');
    }
    setFlockModalOpen(true);
  };

  const handleOpenBarnModal = (barn = null) => {
    if (barn) {
      setSelectedBarn(barn);
      setBarnCode(barn.codigo);
      setBarnName(barn.nombre);
      setBarnCapacity(barn.capacidad_max_aves);
      setBarnArea(barn.area);
    } else {
      setSelectedBarn(null);
      setBarnCode('');
      setBarnName('');
      setBarnCapacity(500);
      setBarnArea(80);
    }
    setBarnModalOpen(true);
  };

  const handleOpenDeadModal = (flock) => {
    setSelectedFlock(flock);
    setDeadCount(1);
    setDeadReason('Enfermedad');
    setDeadDate(new Date().toISOString().slice(0, 10));
    setDeadModalOpen(true);
  };

  // Submit Handlers
  const handleFlockSubmit = (e) => {
    e.preventDefault();
    if (!canWrite()) return alert('Acceso denegado: El perfil de visitante no permite crear o modificar datos.');
    
    const data = {
      nombre: flockName,
      total_aves: flockQty,
      razaId: flockRaza,
      galponId: flockGalpon,
      observacion: flockObs,
      racion_alimento: flockFeed
    };

    if (selectedFlock) {
      updateFlock(selectedFlock.id_lote, data);
    } else {
      addFlock(data, user);
    }
    setFlockModalOpen(false);
  };

  const handleBarnSubmit = (e) => {
    e.preventDefault();
    if (!canWrite()) return alert('Acceso denegado: El perfil de visitante no permite crear o modificar datos.');

    const data = {
      codigo: barnCode,
      nombre: barnName,
      capacidad_max_aves: barnCapacity,
      area: barnArea
    };

    if (selectedBarn) {
      updateBarn(selectedBarn.id_galpon, data);
    } else {
      addBarn(data);
    }
    setBarnModalOpen(false);
  };

  const handleDeadSubmit = (e) => {
    e.preventDefault();
    if (selectedFlock) {
      registerDeadBirds(selectedFlock.id_lote, deadCount, deadReason, deadDate, user);
    }
    setDeadModalOpen(false);
  };

  return (
    <div className="space-y-8">
      {/* Module Header */}
      <div className="flex justify-between items-center bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[#39A900]/10 text-[#39A900] rounded-xl flex items-center justify-center font-bold text-xl">
            <Bird className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-800">Gestión de Gallinas</h2>
            <p className="text-slate-500 text-sm mt-0.5">Controla la crianza, ubicación física (galpones), y historial de lotes avícolas</p>
          </div>
        </div>

        {canWrite() && (
          <button 
            onClick={() => {
              if (activeTab === 'galpones') handleOpenBarnModal();
              else handleOpenFlockModal();
            }}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#39A900] hover:bg-[#2d8600] text-white rounded-xl shadow-md shadow-[#39A900]/25 transition-all font-semibold text-sm"
          >
            <Plus className="w-4.5 h-4.5" />
            {activeTab === 'galpones' ? 'Crear Galpón' : 'Registrar Lote'}
          </button>
        )}
      </div>

      {/* Tabs Switcher */}
      <div className="flex border-b border-slate-200 gap-2">
        <button 
          onClick={() => setActiveTab('lotes')}
          className={`px-6 py-3 font-semibold text-sm transition-all border-b-2 ${activeTab === 'lotes' ? 'border-[#39A900] text-[#39A900]' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
        >
          Lotes (Gallinas)
        </button>
        <button 
          onClick={() => setActiveTab('galpones')}
          className={`px-6 py-3 font-semibold text-sm transition-all border-b-2 ${activeTab === 'galpones' ? 'border-[#39A900] text-[#39A900]' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
        >
          Galpones
        </button>
        <button 
          onClick={() => setActiveTab('historial')}
          className={`px-6 py-3 font-semibold text-sm transition-all border-b-2 ${activeTab === 'historial' ? 'border-[#39A900] text-[#39A900]' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
        >
          Historial de Asignaciones
        </button>
      </div>

      {/* TAB CONTENT: LOTES */}
      {activeTab === 'lotes' && (
        <div className="space-y-6">
          {/* Filters Bar */}
          <div className="flex bg-white px-4 py-3 border border-slate-100 rounded-xl shadow-sm items-center gap-3">
            <Search className="w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Buscar lote o raza..."
              value={flockSearch}
              onChange={(e) => { setFlockSearch(e.target.value); setFlockPage(1); }}
              className="w-full bg-transparent outline-none text-sm text-slate-800 placeholder-slate-400"
            />
          </div>

          {/* Table Card */}
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/70 border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    <th className="px-6 py-4">Lote</th>
                    <th className="px-6 py-4">Raza</th>
                    <th className="px-6 py-4">Galpón Asignado</th>
                    <th className="px-6 py-4">Aves Activas</th>
                    <th className="px-6 py-4">Dieta Recomendada</th>
                    <th className="px-6 py-4">Estado</th>
                    <th className="px-6 py-4 text-center">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                  {paginate(filteredFlocks, flockPage).map((flock) => (
                    <tr key={flock.id_lote} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4 font-semibold text-slate-800">{flock.nombre}</td>
                      <td className="px-6 py-4">{flock.raza?.nombre}</td>
                      <td className="px-6 py-4">{flock.ubicacion?.[0]?.galpon?.nombre || 'Sin asignar'}</td>
                      <td className="px-6 py-4 font-bold text-slate-900">{flock.total_aves.toLocaleString()}</td>
                      <td className="px-6 py-4 text-slate-500">{flock.racion_alimento}</td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${flock.estado === 'ACTIVO' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>
                          {flock.estado}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex justify-center items-center gap-2">
                          {canWrite() && flock.estado === 'ACTIVO' && (
                            <>
                              <button 
                                onClick={() => handleOpenDeadModal(flock)}
                                title="Registrar Bajas"
                                className="p-1.5 text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-lg transition-colors"
                              >
                                <HeartCrack className="w-4 h-4" />
                              </button>
                              <button 
                                onClick={() => {
                                  if(confirm('¿Desea finalizar este lote? No se podrán hacer registros adicionales.')) {
                                    finalizeFlock(flock.id_lote, user);
                                  }
                                }}
                                title="Finalizar Producción"
                                className="p-1.5 text-emerald-600 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-colors"
                              >
                                <CheckCircle className="w-4 h-4" />
                              </button>
                              <button 
                                onClick={() => handleOpenFlockModal(flock)}
                                title="Editar"
                                className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                            </>
                          )}
                          {!canWrite() && (
                            <button 
                              onClick={() => {
                                setSelectedFlock(flock);
                                setFlockModalOpen(true);
                              }}
                              className="p-1.5 text-slate-500 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredFlocks.length === 0 && (
                    <tr>
                      <td colSpan={7} className="px-6 py-10 text-center text-slate-400">
                        No se encontraron lotes registrados.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {totalFlockPages > 1 && (
              <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-500 font-medium">Página {flockPage} de {totalFlockPages}</span>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setFlockPage(p => Math.max(1, p - 1))}
                    disabled={flockPage === 1}
                    className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-50"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => setFlockPage(p => Math.min(totalFlockPages, p + 1))}
                    disabled={flockPage === totalFlockPages}
                    className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-50"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB CONTENT: GALPONES */}
      {activeTab === 'galpones' && (
        <div className="space-y-6">
          <div className="flex bg-white px-4 py-3 border border-slate-100 rounded-xl shadow-sm items-center gap-3">
            <Search className="w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Buscar galpón por nombre o código..."
              value={barnSearch}
              onChange={(e) => { setBarnSearch(e.target.value); setBarnPage(1); }}
              className="w-full bg-transparent outline-none text-sm text-slate-800 placeholder-slate-400"
            />
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/70 border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
                    <th className="px-6 py-4">Código</th>
                    <th className="px-6 py-4">Nombre Galpón</th>
                    <th className="px-6 py-4">Capacidad Aves</th>
                    <th className="px-6 py-4">Área Física (m²)</th>
                    <th className="px-6 py-4 text-center">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                  {paginate(filteredBarns, barnPage).map((barn) => (
                    <tr key={barn.id_galpon} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4 font-bold text-slate-900">{barn.codigo}</td>
                      <td className="px-6 py-4 font-semibold text-slate-800">{barn.nombre}</td>
                      <td className="px-6 py-4">{barn.capacidad_max_aves.toLocaleString()} aves</td>
                      <td className="px-6 py-4">{barn.area} m²</td>
                      <td className="px-6 py-4 text-center">
                        {canWrite() ? (
                          <div className="flex justify-center items-center gap-2">
                            <button 
                              onClick={() => handleOpenBarnModal(barn)}
                              className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => {
                                if (confirm('¿Estás seguro de eliminar este galpón?')) {
                                  deleteBarn(barn.id_galpon);
                                }
                              }}
                              className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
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
                  {filteredBarns.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-6 py-10 text-center text-slate-400">
                        No se encontraron galpones registrados.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {totalBarnPages > 1 && (
              <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-500 font-medium">Página {barnPage} de {totalBarnPages}</span>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setBarnPage(p => Math.max(1, p - 1))}
                    disabled={barnPage === 1}
                    className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-50"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => setBarnPage(p => Math.min(totalBarnPages, p + 1))}
                    disabled={barnPage === totalBarnPages}
                    className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-50"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB CONTENT: HISTORIAL */}
      {activeTab === 'historial' && (
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/70 border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  <th className="px-6 py-4">Fecha y Hora</th>
                  <th className="px-6 py-4">Acción / Descripción</th>
                  <th className="px-6 py-4">Lote Afectado</th>
                  <th className="px-6 py-4">Raza</th>
                  <th className="px-6 py-4">Galpón</th>
                  <th className="px-6 py-4">Cantidad Afectada</th>
                  <th className="px-6 py-4">Usuario</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                {paginate(history, historyPage).map((item) => (
                  <tr key={item.id_historial_asignacion_lote} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 text-slate-500 flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      {new Date(item.fecha).toLocaleString()}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${
                        item.descripcion.includes('Muertas') ? 'bg-red-50 text-red-700' :
                        item.descripcion.includes('Finalizado') ? 'bg-amber-50 text-amber-700' :
                        'bg-emerald-50 text-emerald-700'
                      }`}>
                        {item.descripcion}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-semibold text-slate-800">{item.nombre_elemento}</td>
                    <td className="px-6 py-4">{item.raza_nombre}</td>
                    <td className="px-6 py-4">{item.galpon?.nombre}</td>
                    <td className={`px-6 py-4 font-bold ${item.cantidad_asignada < 0 ? 'text-red-600' : item.cantidad_asignada > 0 ? 'text-emerald-600' : 'text-slate-500'}`}>
                      {item.cantidad_asignada > 0 ? `+${item.cantidad_asignada}` : item.cantidad_asignada}
                    </td>
                    <td className="px-6 py-4 text-slate-500 flex items-center gap-1">
                      <User className="w-4 h-4 text-slate-400" />
                      {item.usuario}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalHistoryPages > 1 && (
            <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-500 font-medium">Página {historyPage} de {totalHistoryPages}</span>
              <div className="flex gap-2">
                <button 
                  onClick={() => setHistoryPage(p => Math.max(1, p - 1))}
                  disabled={historyPage === 1}
                  className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-50"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setHistoryPage(p => Math.min(totalHistoryPages, p + 1))}
                  disabled={historyPage === totalHistoryPages}
                  className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-50"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* MODAL: REGISTRAR/EDITAR LOTE */}
      <AnimatePresence>
        {flockModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden"
            >
              <div className="bg-[#39A900] text-white p-6 flex justify-between items-center">
                <h3 className="text-lg font-bold">
                  {selectedFlock ? 'Editar Información de Lote' : 'Registrar Nuevo Lote'}
                </h3>
                <button onClick={() => setFlockModalOpen(false)} className="text-white hover:bg-white/20 p-1.5 rounded-lg transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleFlockSubmit} className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-slate-500 font-semibold block mb-1">Nombre del Lote</label>
                    <input 
                      type="text" 
                      required
                      disabled={selectedFlock && !canWrite()}
                      value={flockName}
                      onChange={(e) => setFlockName(e.target.value)}
                      className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none focus:border-[#39A900] transition-colors text-sm text-slate-800"
                      placeholder="Lote 2026-X"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-500 font-semibold block mb-1">Total Aves</label>
                    <input 
                      type="number" 
                      required
                      disabled={selectedFlock && !canWrite()}
                      value={flockQty}
                      onChange={(e) => setFlockQty(e.target.value)}
                      className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none focus:border-[#39A900] transition-colors text-sm text-slate-800"
                      placeholder="800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-slate-500 font-semibold block mb-1">Raza de Gallinas</label>
                    <select 
                      value={flockRaza}
                      disabled={selectedFlock && !canWrite()}
                      onChange={(e) => setFlockRaza(e.target.value)}
                      className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none focus:border-[#39A900] bg-white transition-colors text-sm text-slate-800"
                    >
                      {breeds.map(b => (
                        <option key={b.id_raza} value={b.id_raza}>{b.nombre}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-slate-500 font-semibold block mb-1">Galpón Físico</label>
                    <select 
                      value={flockGalpon}
                      disabled={selectedFlock && !canWrite()}
                      onChange={(e) => setFlockGalpon(e.target.value)}
                      className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none focus:border-[#39A900] bg-white transition-colors text-sm text-slate-800"
                    >
                      {barns.map(b => (
                        <option key={b.id_galpon} value={b.id_galpon}>{b.nombre} ({b.codigo})</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs text-slate-500 font-semibold block mb-1">Ración de Alimento Estimada</label>
                  <input 
                    type="text" 
                    value={flockFeed}
                    disabled={selectedFlock && !canWrite()}
                    onChange={(e) => setFlockFeed(e.target.value)}
                    className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none focus:border-[#39A900] transition-colors text-sm text-slate-800"
                    placeholder="120g/ave por día"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-500 font-semibold block mb-1">Observaciones</label>
                  <textarea 
                    value={flockObs}
                    disabled={selectedFlock && !canWrite()}
                    onChange={(e) => setFlockObs(e.target.value)}
                    rows={3}
                    className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none focus:border-[#39A900] transition-colors text-sm text-slate-800 resize-none"
                    placeholder="Detalles sobre el estado del lote..."
                  />
                </div>

                {canWrite() && (
                  <div className="flex gap-3 justify-end pt-4 border-t border-slate-100">
                    <button 
                      type="button" 
                      onClick={() => setFlockModalOpen(false)}
                      className="px-4 py-2 border border-slate-200 text-slate-600 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors"
                    >
                      Cancelar
                    </button>
                    <button 
                      type="submit"
                      className="px-5 py-2 bg-[#39A900] hover:bg-[#2d8600] text-white rounded-xl text-sm font-semibold shadow-md shadow-[#39A900]/25 transition-all"
                    >
                      Guardar Lote
                    </button>
                  </div>
                )}
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL: CREAR/EDITAR GALPON */}
      <AnimatePresence>
        {barnModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden"
            >
              <div className="bg-[#39A900] text-white p-6 flex justify-between items-center">
                <h3 className="text-lg font-bold">
                  {selectedBarn ? 'Editar Galpón' : 'Crear Nuevo Galpón'}
                </h3>
                <button onClick={() => setBarnModalOpen(false)} className="text-white hover:bg-white/20 p-1.5 rounded-lg transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleBarnSubmit} className="p-6 space-y-4">
                <div>
                  <label className="text-xs text-slate-500 font-semibold block mb-1">Código del Galpón</label>
                  <input 
                    type="text" 
                    required
                    value={barnCode}
                    onChange={(e) => setBarnCode(e.target.value)}
                    className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none focus:border-[#39A900] transition-colors text-sm text-slate-800"
                    placeholder="G-00X"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-500 font-semibold block mb-1">Nombre / Identificador</label>
                  <input 
                    type="text" 
                    required
                    value={barnName}
                    onChange={(e) => setBarnName(e.target.value)}
                    className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none focus:border-[#39A900] transition-colors text-sm text-slate-800"
                    placeholder="Galpón de Crianza..."
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-slate-500 font-semibold block mb-1">Capacidad Máxima</label>
                    <input 
                      type="number" 
                      required
                      value={barnCapacity}
                      onChange={(e) => setBarnCapacity(e.target.value)}
                      className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none focus:border-[#39A900] transition-colors text-sm text-slate-800"
                      placeholder="1000"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-500 font-semibold block mb-1">Área Física (m²)</label>
                    <input 
                      type="number" 
                      step="0.01"
                      required
                      value={barnArea}
                      onChange={(e) => setBarnArea(e.target.value)}
                      className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none focus:border-[#39A900] transition-colors text-sm text-slate-800"
                      placeholder="120"
                    />
                  </div>
                </div>

                <div className="flex gap-3 justify-end pt-4 border-t border-slate-100">
                  <button 
                    type="button" 
                    onClick={() => setBarnModalOpen(false)}
                    className="px-4 py-2 border border-slate-200 text-slate-600 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors"
                  >
                    Cancelar
                  </button>
                  <button 
                    type="submit"
                    className="px-5 py-2 bg-[#39A900] hover:bg-[#2d8600] text-white rounded-xl text-sm font-semibold shadow-md shadow-[#39A900]/25 transition-all"
                  >
                    Guardar Galpón
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL: REGISTRAR DECESOS DE AVES */}
      <AnimatePresence>
        {deadModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden"
            >
              <div className="bg-rose-600 text-white p-6 flex justify-between items-center">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <HeartCrack className="w-5 h-5" /> Registrar Bajas
                </h3>
                <button onClick={() => setDeadModalOpen(false)} className="text-white hover:bg-white/20 p-1.5 rounded-lg transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleDeadSubmit} className="p-6 space-y-4">
                <p className="text-xs text-slate-500 font-medium leading-relaxed">
                  Ingrese la cantidad de aves que se darán de baja del lote <span className="font-bold text-slate-800">{selectedFlock?.nombre}</span> y la causa.
                </p>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-slate-500 font-semibold block mb-1">Cantidad</label>
                    <input 
                      type="number" 
                      required
                      min={1}
                      max={selectedFlock?.total_aves || 1}
                      value={deadCount}
                      onChange={(e) => setDeadCount(e.target.value)}
                      className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none focus:border-rose-500 transition-colors text-sm text-slate-800 font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-500 font-semibold block mb-1">Fecha</label>
                    <input 
                      type="date" 
                      required
                      value={deadDate}
                      onChange={(e) => setDeadDate(e.target.value)}
                      className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none focus:border-rose-500 transition-colors text-sm text-slate-800"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-slate-500 font-semibold block mb-1">Motivo / Causa</label>
                  <select 
                    value={deadReason}
                    onChange={(e) => setDeadReason(e.target.value)}
                    className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none focus:border-rose-500 bg-white transition-colors text-sm text-slate-800"
                  >
                    <option value="Enfermedad">Enfermedad / Epidemia</option>
                    <option value="Asfixia">Asfixia por Calor</option>
                    <option value="Aplastamiento">Aplastamiento</option>
                    <option value="Causas naturales">Causas naturales / Edad</option>
                    <option value="Otro">Otro Motivo</option>
                  </select>
                </div>

                <div className="flex gap-3 justify-end pt-4 border-t border-slate-100">
                  <button 
                    type="button" 
                    onClick={() => setDeadModalOpen(false)}
                    className="px-4 py-2 border border-slate-200 text-slate-600 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors"
                  >
                    Cancelar
                  </button>
                  <button 
                    type="submit"
                    className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-sm font-semibold shadow-md shadow-rose-500/25 transition-all"
                  >
                    Registrar Bajas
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
