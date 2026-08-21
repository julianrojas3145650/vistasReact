import React, { useState, useEffect, useRef } from 'react';
import { useEggs } from '../hooks/useEggs';
import { useFlocks } from '../hooks/useFlocks';
import { useAuth } from '../hooks/useAuth';
import { 
  Egg, Search, Plus, ShieldAlert, Sparkles, Scale, RefreshCw, Eye, EyeOff, Play, Pause, Trash2, Edit2, X, AlertOctagon 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Eggs() {
  const { flocks } = useFlocks();
  const { 
    eggTypes, inventory, damagedItems, historyItems, 
    totalToday, getCountByType, classifyEggsManual, simulateAutoClassification, 
    registerDamaged, updateInventory, deleteInventory 
  } = useEggs();

  const { canWrite } = useAuth();

  const [activeTab, setActiveTab] = useState('manual'); // 'manual' or 'auto'
  const [subTab, setSubTab] = useState('inventario'); // 'inventario', 'danados', 'historial'

  // Form states - Manual
  const [manualLote, setManualLote] = useState('');
  const [manualTipo, setManualTipo] = useState('');
  const [manualQty, setManualQty] = useState('');

  // Form states - Auto
  const [autoLote, setAutoLote] = useState('');
  const [isSimulating, setIsSimulating] = useState(false);
  const [currentWeight, setCurrentWeight] = useState(0);
  const [currentClassified, setCurrentClassified] = useState(null);
  const [autoStats, setAutoStats] = useState({ Jumbo: 0, AAA: 0, AA: 0, A: 0, B: 0, C: 0 });

  // Modal states - Damaged
  const [damageModalOpen, setDamageModalOpen] = useState(false);
  const [damageInventoryId, setDamageInventoryId] = useState('');
  const [damageQty, setDamageQty] = useState(1);
  const [damageReason, setDamageReason] = useState('Fisurado');

  // Modal states - Edit
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editId, setEditId] = useState('');
  const [editLote, setEditLote] = useState('');
  const [editTipo, setEditTipo] = useState('');
  const [editQty, setEditQty] = useState('');

  // Search states
  const [searchQuery, setSearchQuery] = useState('');

  // Timer Ref for auto simulation
  const timerRef = useRef(null);

  // Set default values when flocks load
  useEffect(() => {
    if (flocks.length > 0) {
      setManualLote(flocks[0].id_lote);
      setAutoLote(flocks[0].id_lote);
    }
    if (eggTypes.length > 0) {
      setManualTipo(eggTypes[0].id_tipo);
    }
  }, [flocks, eggTypes]);

  // Handle auto simulation tick
  useEffect(() => {
    if (isSimulating) {
      timerRef.current = setInterval(() => {
        const result = simulateAutoClassification(autoLote, flocks);
        if (result) {
          setCurrentWeight(result.weight);
          setCurrentClassified(result);
          setAutoStats(prev => ({
            ...prev,
            [result.typeName]: prev[result.typeName] + result.qty
          }));
        }
      }, 1500);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isSimulating, autoLote, flocks]);

  // Manual submit
  const handleManualSubmit = (e) => {
    e.preventDefault();
    if (!canWrite()) return alert('Acceso denegado: Visitante no puede registrar.');
    const success = classifyEggsManual(manualLote, manualTipo, manualQty, flocks);
    if (success) {
      setManualQty('');
      alert('Clasificación manual registrada exitosamente.');
    }
  };

  // Damage submit
  const handleDamageSubmit = (e) => {
    e.preventDefault();
    const success = registerDamaged(damageInventoryId, damageQty, damageReason);
    if (success) {
      setDamageModalOpen(false);
      alert('Huevo dañado registrado exitosamente.');
    }
  };

  // Edit submit
  const handleEditSubmit = (e) => {
    e.preventDefault();
    updateInventory(editId, editLote, editTipo, editQty, flocks);
    setEditModalOpen(false);
  };

  const activeFlocks = flocks.filter(f => f.estado === 'ACTIVO');

  return (
    <div className="space-y-8">
      {/* Module Header */}
      <div className="flex bg-white p-6 rounded-2xl border border-slate-100 shadow-sm justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-500/10 text-amber-600 rounded-xl flex items-center justify-center font-bold text-xl">
            <Egg className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-800">Gestión de Huevos</h2>
            <p className="text-slate-500 text-sm mt-0.5">Clasifica y controla el inventario de huevos por tipo (peso) de forma manual o automatizada</p>
          </div>
        </div>
      </div>

      {/* Mini Stats Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {eggTypes.map((type) => {
          const qty = getCountByType(type.id_tipo);
          return (
            <div key={type.id_tipo} className="bg-white p-4 border border-slate-100 rounded-xl shadow-sm text-center">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">{type.tipo}</span>
              <span className="text-2xl font-extrabold text-slate-800 block mt-1">{qty.toLocaleString()}</span>
              <span className="text-[10px] text-slate-500 block mt-0.5">unidades</span>
            </div>
          );
        })}
      </div>

      {/* Tabs of Classification */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* LEFT COLUMN: CLASSIFICATION CONTROLLER */}
        <div className="lg:col-span-1 bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden flex flex-col">
          <div className="flex border-b border-slate-100">
            <button 
              onClick={() => { setIsSimulating(false); setActiveTab('manual'); }}
              className={`flex-1 py-3 text-sm font-bold border-b-2 transition-all ${activeTab === 'manual' ? 'border-[#39A900] text-[#39A900] bg-slate-50/50' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
            >
              Clasificación Manual
            </button>
            <button 
              onClick={() => setActiveTab('auto')}
              className={`flex-1 py-3 text-sm font-bold border-b-2 transition-all ${activeTab === 'auto' ? 'border-[#39A900] text-[#39A900] bg-slate-50/50' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
            >
              Sensores de Cámara
            </button>
          </div>

          <div className="p-6 flex-1 flex flex-col justify-between">
            {activeTab === 'manual' && (
              <form onSubmit={handleManualSubmit} className="space-y-4">
                <div>
                  <label className="text-xs text-slate-500 font-semibold block mb-1">Lote de Gallinas</label>
                  <select 
                    value={manualLote} 
                    onChange={(e) => setManualLote(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-[#39A900] bg-white text-sm text-slate-800"
                  >
                    {activeFlocks.map(f => (
                      <option key={f.id_lote} value={f.id_lote}>{f.nombre}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-slate-500 font-semibold block mb-1">Tipo de Huevo</label>
                    <select 
                      value={manualTipo} 
                      onChange={(e) => setManualTipo(e.target.value)}
                      className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-[#39A900] bg-white text-sm text-slate-800"
                    >
                      {eggTypes.map(t => (
                        <option key={t.id_tipo} value={t.id_tipo}>{t.tipo}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-slate-500 font-semibold block mb-1">Cantidad Huevos</label>
                    <input 
                      type="number" 
                      required
                      min={1}
                      value={manualQty}
                      onChange={(e) => setManualQty(e.target.value)}
                      placeholder="100"
                      className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-[#39A900] text-sm text-slate-800"
                    />
                  </div>
                </div>

                <button 
                  type="submit" 
                  disabled={!canWrite()}
                  className="w-full bg-[#39A900] hover:bg-[#2d8600] disabled:opacity-50 text-white font-bold py-2.5 rounded-xl transition-all shadow-md shadow-[#39A900]/25 text-sm"
                >
                  Registrar Clasificación
                </button>
              </form>
            )}

            {activeTab === 'auto' && (
              <div className="space-y-5 flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  <div>
                    <label className="text-xs text-slate-500 font-semibold block mb-1">Lote en Banda Transportadora</label>
                    <select 
                      value={autoLote} 
                      onChange={(e) => setAutoLote(e.target.value)}
                      disabled={isSimulating}
                      className="w-full px-3.5 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-[#39A900] bg-white text-sm text-slate-800 disabled:opacity-60"
                    >
                      {activeFlocks.map(f => (
                        <option key={f.id_lote} value={f.id_lote}>{f.nombre}</option>
                      ))}
                    </select>
                  </div>

                  {/* Simulated Camera Feed view */}
                  <div className="relative aspect-video rounded-xl bg-slate-900 border border-slate-800 overflow-hidden flex items-center justify-center shadow-inner">
                    {/* Blinking recording point */}
                    <div className="absolute top-3 left-3 flex items-center gap-1.5 z-10 bg-slate-900/60 px-2 py-0.5 rounded text-[10px] font-bold text-red-500">
                      <span className={`w-2 h-2 rounded-full bg-red-600 ${isSimulating ? 'animate-ping' : ''}`}></span>
                      {isSimulating ? 'CAM_LIVE' : 'CAM_STANDBY'}
                    </div>

                    {isSimulating ? (
                      <>
                        {/* Laser line moving back and forth */}
                        <motion.div 
                          animate={{ y: ['-100%', '100%'] }}
                          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                          className="absolute w-full h-[3px] bg-green-500 shadow-[0_0_10px_#22c55e] z-10"
                        />
                        {/* Egg scrolling effect or image */}
                        <div className="text-center space-y-2 z-10">
                          <Egg className="w-14 h-14 text-yellow-100/90 mx-auto animate-bounce" />
                          <span className="text-[10px] text-green-400 font-semibold tracking-widest block uppercase">Analizando Forma y Peso...</span>
                        </div>
                      </>
                    ) : (
                      <div className="text-center p-4">
                        <EyeOff className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                        <span className="text-xs text-slate-500 font-semibold">Cámara Apagada</span>
                      </div>
                    )}
                  </div>

                  {/* Scale Sensors */}
                  <div className="bg-slate-50 p-4 border border-slate-100 rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Scale className="w-5 h-5 text-slate-400" />
                      <span className="text-xs font-semibold text-slate-600">Celda de Carga:</span>
                    </div>
                    <span className="text-lg font-black text-slate-800">{isSimulating ? `${currentWeight} g` : '0 g'}</span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button 
                    onClick={() => setIsSimulating(!isSimulating)}
                    disabled={!canWrite()}
                    className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl font-bold text-xs transition-all shadow-md ${
                      isSimulating 
                        ? 'bg-rose-500 hover:bg-rose-600 text-white shadow-rose-500/20' 
                        : 'bg-[#39A900] hover:bg-[#2d8600] text-white shadow-[#39A900]/20'
                    }`}
                  >
                    {isSimulating ? (
                      <>
                        <Pause className="w-4 h-4" /> Detener Sensores
                      </>
                    ) : (
                      <>
                        <Play className="w-4 h-4" /> Encender Sensores
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: TABLES GRID */}
        <div className="lg:col-span-2 space-y-6">
          {/* Tables sub-tab switcher */}
          <div className="flex border-b border-slate-200">
            <button 
              onClick={() => setSubTab('inventario')}
              className={`px-5 py-2.5 font-bold text-sm border-b-2 transition-all ${subTab === 'inventario' ? 'border-[#39A900] text-[#39A900]' : 'border-transparent text-slate-400 hover:text-slate-700'}`}
            >
              Inventario de Huevos
            </button>
            <button 
              onClick={() => setSubTab('danados')}
              className={`px-5 py-2.5 font-bold text-sm border-b-2 transition-all ${subTab === 'danados' ? 'border-[#39A900] text-[#39A900]' : 'border-transparent text-slate-400 hover:text-slate-700'}`}
            >
              Huevos Dañados
            </button>
            <button 
              onClick={() => setSubTab('historial')}
              className={`px-5 py-2.5 font-bold text-sm border-b-2 transition-all ${subTab === 'historial' ? 'border-[#39A900] text-[#39A900]' : 'border-transparent text-slate-400 hover:text-slate-700'}`}
            >
              Historial de Producción
            </button>
          </div>

          {/* TABLE: INVENTARIO */}
          {subTab === 'inventario' && (
            <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50/70 border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
                      <th className="px-6 py-4">Lote Origen</th>
                      <th className="px-6 py-4">Clasificación</th>
                      <th className="px-6 py-4">Cantidad</th>
                      <th className="px-6 py-4">Peso Promedio</th>
                      <th className="px-6 py-4">Fecha Clasificación</th>
                      <th className="px-6 py-4 text-center">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                    {inventory.map((item) => (
                      <tr key={item.id_inventario_huevo} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-4 font-semibold text-slate-800">{item.lote?.nombre}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold ${
                            item.tipo_huevo?.tipo === 'Jumbo' ? 'bg-purple-50 text-purple-700' :
                            item.tipo_huevo?.tipo === 'AAA' ? 'bg-blue-50 text-blue-700' :
                            item.tipo_huevo?.tipo === 'AA' ? 'bg-emerald-50 text-emerald-700' :
                            'bg-slate-100 text-slate-700'
                          }`}>
                            {item.tipo_huevo?.tipo}
                          </span>
                        </td>
                        <td className="px-6 py-4 font-bold text-slate-900">{item.cantidad.toLocaleString()} uds</td>
                        <td className="px-6 py-4 text-slate-500">{item.peso_promedio} g</td>
                        <td className="px-6 py-4 text-slate-500">{new Date(item.produccion?.produccionFecha).toLocaleString()}</td>
                        <td className="px-6 py-4 text-center">
                          {canWrite() ? (
                            <div className="flex justify-center items-center gap-1.5">
                              <button 
                                onClick={() => {
                                  setDamageInventoryId(item.id_inventario_huevo);
                                  setDamageQty(1);
                                  setDamageModalOpen(true);
                                }}
                                title="Reportar Dañado"
                                className="p-1.5 text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-lg transition-colors"
                              >
                                <AlertOctagon className="w-4 h-4" />
                              </button>
                              <button 
                                onClick={() => {
                                  setEditId(item.id_inventario_huevo);
                                  setEditLote(item.lote?.id_lote || '');
                                  setEditTipo(item.tipo_huevo?.id_tipo || '');
                                  setEditQty(item.cantidad);
                                  setEditModalOpen(true);
                                }}
                                className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button 
                                onClick={() => {
                                  if (confirm('¿Eliminar registro de inventario?')) {
                                    deleteInventory(item.id_inventario_huevo);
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
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TABLE: DANADOS */}
          {subTab === 'danados' && (
            <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50/70 border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
                      <th className="px-6 py-4">Fecha</th>
                      <th className="px-6 py-4">Lote</th>
                      <th className="px-6 py-4">Clasificación</th>
                      <th className="px-6 py-4">Cantidad Dañada</th>
                      <th className="px-6 py-4">Causa / Razón</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                    {damagedItems.map((item, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-4 text-slate-500">{new Date(item.registeredAt).toLocaleString()}</td>
                        <td className="px-6 py-4 font-semibold text-slate-800">{item.inventario?.lote?.nombre}</td>
                        <td className="px-6 py-4">{item.inventario?.tipo_huevo?.tipo}</td>
                        <td className="px-6 py-4 font-bold text-red-600">-{item.cantidad} uds</td>
                        <td className="px-6 py-4 text-slate-600">{item.razon}</td>
                      </tr>
                    ))}
                    {damagedItems.length === 0 && (
                      <tr>
                        <td colSpan={5} className="px-6 py-8 text-center text-slate-400">
                          Sin incidencias de huevos dañados registradas.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TABLE: HISTORIAL */}
          {subTab === 'historial' && (
            <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50/70 border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
                      <th className="px-6 py-4">Fecha Producción</th>
                      <th className="px-6 py-4">Lote</th>
                      <th className="px-6 py-4">Tipo</th>
                      <th className="px-6 py-4">Cantidad</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                    {historyItems.map((item) => (
                      <tr key={item.id_produccion_huevo} className="hover:bg-slate-50/50 transition-colors">
                        <td className="px-6 py-4 text-slate-500">{new Date(item.produccionFecha).toLocaleString()}</td>
                        <td className="px-6 py-4 font-semibold text-slate-800">{item.lote?.nombre}</td>
                        <td className="px-6 py-4">{item.tipo_huevo?.tipo}</td>
                        <td className="px-6 py-4 font-extrabold text-emerald-600">+{item.cantidady.toLocaleString()} uds</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* MODAL: REPORTAR HUEVO DAÑADO */}
      <AnimatePresence>
        {damageModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden"
            >
              <div className="bg-rose-600 text-white p-6 flex justify-between items-center">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <AlertOctagon className="w-5 h-5" /> Reportar Daño
                </h3>
                <button onClick={() => setDamageModalOpen(false)} className="text-white hover:bg-white/20 p-1.5 rounded-lg transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleDamageSubmit} className="p-6 space-y-4">
                <div>
                  <label className="text-xs text-slate-500 font-semibold block mb-1">Cantidad de Huevos Dañados</label>
                  <input 
                    type="number" 
                    required
                    min={1}
                    value={damageQty}
                    onChange={(e) => setDamageQty(e.target.value)}
                    className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none focus:border-rose-500 text-sm text-slate-800"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-500 font-semibold block mb-1">Causa / Razón</label>
                  <select 
                    value={damageReason}
                    onChange={(e) => setDamageReason(e.target.value)}
                    className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none focus:border-rose-500 bg-white text-sm text-slate-800"
                  >
                    <option value="Fisurado">Fisurado / Trizado</option>
                    <option value="Roto completo">Roto Completo</option>
                    <option value="Manchado / Sucio">Manchado / Sucio (Descarte)</option>
                    <option value="Deforme">Deforme / Cáscara Blanda</option>
                  </select>
                </div>

                <div className="flex gap-3 justify-end pt-4 border-t border-slate-100">
                  <button 
                    type="button" 
                    onClick={() => setDamageModalOpen(false)}
                    className="px-4 py-2 border border-slate-200 text-slate-600 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors"
                  >
                    Cancelar
                  </button>
                  <button 
                    type="submit"
                    className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-sm font-semibold shadow-md shadow-rose-500/25 transition-all"
                  >
                    Guardar Incidencia
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL: EDITAR REGISTRO INVENTARIO */}
      <AnimatePresence>
        {editModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden"
            >
              <div className="bg-[#39A900] text-white p-6 flex justify-between items-center">
                <h3 className="text-lg font-bold">Editar Registro de Inventario</h3>
                <button onClick={() => setEditModalOpen(false)} className="text-white hover:bg-white/20 p-1.5 rounded-lg transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleEditSubmit} className="p-6 space-y-4">
                <div>
                  <label className="text-xs text-slate-500 font-semibold block mb-1">Lote Origen</label>
                  <select 
                    value={editLote} 
                    onChange={(e) => setEditLote(e.target.value)}
                    className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none text-sm text-slate-800 bg-white"
                  >
                    {activeFlocks.map(f => (
                      <option key={f.id_lote} value={f.id_lote}>{f.nombre}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-slate-500 font-semibold block mb-1">Clasificación</label>
                    <select 
                      value={editTipo} 
                      onChange={(e) => setEditTipo(e.target.value)}
                      className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none text-sm text-slate-800 bg-white"
                    >
                      {eggTypes.map(t => (
                        <option key={t.id_tipo} value={t.id_tipo}>{t.tipo}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-slate-500 font-semibold block mb-1">Cantidad</label>
                    <input 
                      type="number" 
                      required
                      value={editQty}
                      onChange={(e) => setEditQty(e.target.value)}
                      className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none text-sm text-slate-800"
                    />
                  </div>
                </div>

                <div className="flex gap-3 justify-end pt-4 border-t border-slate-100">
                  <button 
                    type="button" 
                    onClick={() => setEditModalOpen(false)}
                    className="px-4 py-2 border border-slate-200 text-slate-600 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors"
                  >
                    Cancelar
                  </button>
                  <button 
                    type="submit"
                    className="px-5 py-2 bg-[#39A900] hover:bg-[#2d8600] text-white rounded-xl text-sm font-semibold shadow-md shadow-[#39A900]/25 transition-all"
                  >
                    Guardar Cambios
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
