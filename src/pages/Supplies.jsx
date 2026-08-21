import React, { useState } from 'react';
import { useSupplies } from '../hooks/useSupplies';
import { useAuth } from '../hooks/useAuth';
import { 
  Box, Search, Plus, Edit2, Trash2, Warehouse, Sparkles, RefreshCw, X, 
  History, ShieldAlert, ArrowDownLeft, ArrowUpRight, Scale, UserCheck, Calendar 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Supplies() {
  const { 
    categories, units, supplies, historyItems, 
    totalAlimento, totalHerramientas, totalMedicamentos, 
    addSupply, updateSupply, deleteSupply, reabastecerSupply 
  } = useSupplies();

  const { user, canWrite } = useAuth();

  // Search & Filters
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Modal States
  const [supplyModalOpen, setSupplyModalOpen] = useState(false);
  const [selectedSupply, setSelectedSupply] = useState(null);

  const [historyModalOpen, setHistoryModalOpen] = useState(false);

  const [restockModalOpen, setRestockModalOpen] = useState(false);
  const [restockSupplyId, setRestockSupplyId] = useState('');
  const [restockQty, setRestockQty] = useState('');
  const [restockReason, setRestockReason] = useState('Compra de lote');

  // Form States - Supply
  const [supplyName, setSupplyName] = useState('');
  const [supplyQty, setSupplyQty] = useState('');
  const [supplyCategory, setSupplyCategory] = useState('');
  const [supplyUnit, setSupplyUnit] = useState('');
  const [supplyMinStock, setSupplyMinStock] = useState('');
  const [supplyProvider, setSupplyProvider] = useState('');
  const [supplyPrice, setSupplyPrice] = useState('');

  // Pagination
  const [page, setPage] = useState(1);
  const itemsPerPage = 6;

  // Filter logic
  const filteredSupplies = supplies.filter(s => {
    const matchesSearch = s.nombre.toLowerCase().includes(search.toLowerCase()) || 
                          (s.proveedor && s.proveedor.toLowerCase().includes(search.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || s.categoria?.id_categoria_insumo === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const totalPages = Math.ceil(filteredSupplies.length / itemsPerPage) || 1;
  const paginatedSupplies = filteredSupplies.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  const handleOpenSupplyModal = (supply = null) => {
    if (supply) {
      setSelectedSupply(supply);
      setSupplyName(supply.nombre);
      setSupplyQty(supply.cantidad);
      setSupplyCategory(supply.categoria?.id_categoria_insumo || categories[0]?.id_categoria_insumo);
      setSupplyUnit(supply.unidadMedida?.id_unidad_medida || units[0]?.id_unidad_medida);
      setSupplyMinStock(supply.stockMinimo);
      setSupplyProvider(supply.proveedor);
      setSupplyPrice(supply.precioUnitario);
    } else {
      setSelectedSupply(null);
      setSupplyName('');
      setSupplyQty('');
      setSupplyCategory(categories[0]?.id_categoria_insumo || '');
      setSupplyUnit(units[0]?.id_unidad_medida || '');
      setSupplyMinStock('');
      setSupplyProvider('');
      setSupplyPrice('');
    }
    setSupplyModalOpen(true);
  };

  const handleOpenRestockModal = (supply) => {
    setRestockSupplyId(supply.id_insumo);
    setRestockQty('');
    setRestockReason('Reposición de stock rutinaria');
    setRestockModalOpen(true);
  };

  const handleSupplySubmit = (e) => {
    e.preventDefault();
    if (!canWrite()) return alert('Acceso denegado: Visitante no tiene permisos de escritura.');

    const data = {
      nombre: supplyName,
      cantidad: supplyQty,
      id_categoria: supplyCategory,
      id_unidad_medida: supplyUnit,
      stockMinimo: supplyMinStock,
      proveedor: supplyProvider,
      precioUnitario: supplyPrice,
      fecha: new Date().toISOString()
    };

    if (selectedSupply) {
      updateSupply(selectedSupply.id_insumo, data, user);
    } else {
      addSupply(data, user);
    }
    setSupplyModalOpen(false);
  };

  const handleRestockSubmit = (e) => {
    e.preventDefault();
    reabastecerSupply(restockSupplyId, restockQty, restockReason, user);
    setRestockModalOpen(false);
    alert('Stock reabastecido correctamente.');
  };

  return (
    <div className="space-y-8">
      {/* Module Header */}
      <div className="flex bg-white p-6 rounded-2xl border border-slate-100 shadow-sm justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-pink-500/10 text-pink-600 rounded-xl flex items-center justify-center font-bold text-xl">
            <Box className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-800">Gestión de Insumos</h2>
            <p className="text-slate-500 text-sm mt-0.5">Administra los insumos de la granja (alimentos, medicinas, equipos), alertas de stock mínimo y registros de reabastecimiento</p>
          </div>
        </div>

        <div className="flex gap-2.5">
          <button 
            onClick={() => setHistoryModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 text-slate-700 hover:text-slate-900 rounded-xl shadow-sm hover:shadow transition-all font-semibold text-sm"
          >
            <History className="w-4.5 h-4.5" />
            Historial de Movimientos
          </button>
          {canWrite() && (
            <button 
              onClick={() => handleOpenSupplyModal()}
              className="flex items-center gap-2 px-4 py-2.5 bg-[#39A900] hover:bg-[#2d8600] text-white rounded-xl shadow-md shadow-[#39A900]/25 transition-all font-semibold text-sm"
            >
              <Plus className="w-4.5 h-4.5" />
              Registrar Insumo
            </button>
          )}
        </div>
      </div>

      {/* Mini Stats Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 border border-slate-100 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center font-extrabold">AL</div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Alimento en Silos</span>
            <span className="text-2xl font-extrabold text-slate-800">{totalAlimento().toLocaleString()} kg</span>
          </div>
        </div>
        <div className="bg-white p-6 border border-slate-100 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center font-extrabold">ME</div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Medicamentos / Vacunas</span>
            <span className="text-2xl font-extrabold text-slate-800">{totalMedicamentos().toLocaleString()} L/ud</span>
          </div>
        </div>
        <div className="bg-white p-6 border border-slate-100 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center font-extrabold">HE</div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Herramientas Activas</span>
            <span className="text-2xl font-extrabold text-slate-800">{totalHerramientas().toLocaleString()} uds</span>
          </div>
        </div>
      </div>

      {/* Filter and Table Section */}
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row gap-4 bg-white p-4 border border-slate-100 rounded-xl shadow-sm items-center justify-between">
          <div className="flex items-center gap-3 bg-slate-50 px-3.5 py-2 rounded-lg border border-slate-100 w-full md:w-96">
            <Search className="w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Buscar insumo o proveedor..."
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              className="bg-transparent border-none outline-none text-sm text-slate-800 placeholder-slate-400 w-full"
            />
          </div>

          <div className="flex gap-2 w-full md:w-auto">
            <button 
              onClick={() => { setSelectedCategory('all'); setPage(1); }}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors ${selectedCategory === 'all' ? 'bg-[#39A900] text-white' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}`}
            >
              Todos
            </button>
            {categories.map(c => (
              <button 
                key={c.id_categoria_insumo}
                onClick={() => { setSelectedCategory(c.id_categoria_insumo); setPage(1); }}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors ${selectedCategory === c.id_categoria_insumo ? 'bg-[#39A900] text-white' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}`}
              >
                {c.nombre_categoria}
              </button>
            ))}
          </div>
        </div>

        {/* Inventory Grid / Table */}
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/70 border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  <th className="px-6 py-4">Insumo</th>
                  <th className="px-6 py-4">Categoría</th>
                  <th className="px-6 py-4">Stock Actual</th>
                  <th className="px-6 py-4">Stock Mínimo</th>
                  <th className="px-6 py-4">Proveedor</th>
                  <th className="px-6 py-4">Precio Unitario</th>
                  <th className="px-6 py-4">Responsable</th>
                  <th className="px-6 py-4 text-center">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                {paginatedSupplies.map((supply) => {
                  const lowStock = supply.cantidad <= supply.stockMinimo;
                  return (
                    <tr key={supply.id_insumo} className={`hover:bg-slate-50/50 transition-colors ${lowStock ? 'bg-red-50/20' : ''}`}>
                      <td className="px-6 py-4 font-semibold text-slate-800">{supply.nombre}</td>
                      <td className="px-6 py-4">{supply.categoria?.nombre_categoria}</td>
                      <td className={`px-6 py-4 font-bold ${lowStock ? 'text-red-600' : 'text-slate-900'}`}>
                        {supply.cantidad.toLocaleString()} {supply.unidadMedida?.abreviatura}
                        {lowStock && (
                          <span className="ml-2 inline-flex items-center px-1.5 py-0.5 rounded bg-red-100 text-[10px] text-red-700 font-bold uppercase tracking-wider">
                            Bajo Stock
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-slate-500">{supply.stockMinimo} {supply.unidadMedida?.abreviatura}</td>
                      <td className="px-6 py-4">{supply.proveedor || 'Sin proveedor'}</td>
                      <td className="px-6 py-4 font-semibold">${supply.precioUnitario.toLocaleString()} Cop</td>
                      <td className="px-6 py-4 text-slate-500">
                        {supply.llamarUsuario?.usuario?.nombre} {supply.llamarUsuario?.usuario?.apellido}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {canWrite() ? (
                          <div className="flex justify-center items-center gap-1.5">
                            <button 
                              onClick={() => handleOpenRestockModal(supply)}
                              title="Reabastecer Stock"
                              className="p-1.5 text-emerald-600 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition-colors"
                            >
                              <RefreshCw className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => handleOpenSupplyModal(supply)}
                              className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => {
                                if (confirm('¿Eliminar este insumo del sistema?')) {
                                  deleteSupply(supply.id_insumo);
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
                  );
                })}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="px-6 py-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs text-slate-500 font-medium">Página {page} de {totalPages}</span>
              <div className="flex gap-2">
                <button 
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-50"
                >
                  Previo
                </button>
                <button 
                  onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 disabled:opacity-50"
                >
                  Siguiente
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* MODAL: REGISTRAR/EDITAR INSUMO */}
      <AnimatePresence>
        {supplyModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden"
            >
              <div className="bg-[#39A900] text-white p-6 flex justify-between items-center">
                <h3 className="text-lg font-bold">
                  {selectedSupply ? 'Editar Insumo' : 'Registrar Nuevo Insumo'}
                </h3>
                <button onClick={() => setSupplyModalOpen(false)} className="text-white hover:bg-white/20 p-1.5 rounded-lg transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSupplySubmit} className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-slate-500 font-semibold block mb-1">Nombre Insumo</label>
                    <input 
                      type="text" 
                      required
                      value={supplyName}
                      onChange={(e) => setSupplyName(e.target.value)}
                      className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none focus:border-[#39A900] text-sm text-slate-800"
                      placeholder="Maíz Purina..."
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-500 font-semibold block mb-1">Stock Inicial</label>
                    <input 
                      type="number" 
                      required
                      value={supplyQty}
                      onChange={(e) => setSupplyQty(e.target.value)}
                      className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none focus:border-[#39A900] text-sm text-slate-800"
                      placeholder="100"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-slate-500 font-semibold block mb-1">Categoría</label>
                    <select 
                      value={supplyCategory}
                      onChange={(e) => setSupplyCategory(e.target.value)}
                      className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none focus:border-[#39A900] bg-white text-sm text-slate-800"
                    >
                      {categories.map(c => (
                        <option key={c.id_categoria_insumo} value={c.id_categoria_insumo}>{c.nombre_categoria}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-slate-500 font-semibold block mb-1">Unidad de Medida</label>
                    <select 
                      value={supplyUnit}
                      onChange={(e) => setSupplyUnit(e.target.value)}
                      className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none focus:border-[#39A900] bg-white text-sm text-slate-800"
                    >
                      {units.map(u => (
                        <option key={u.id_unidad_medida} value={u.id_unidad_medida}>{u.nombre} ({u.abreviatura})</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-slate-500 font-semibold block mb-1">Stock Mínimo Alerta</label>
                    <input 
                      type="number" 
                      required
                      value={supplyMinStock}
                      onChange={(e) => setSupplyMinStock(e.target.value)}
                      className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none focus:border-[#39A900] text-sm text-slate-800"
                      placeholder="20"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-500 font-semibold block mb-1">Precio Unitario (COP)</label>
                    <input 
                      type="number" 
                      required
                      value={supplyPrice}
                      onChange={(e) => setSupplyPrice(e.target.value)}
                      className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none focus:border-[#39A900] text-sm text-slate-800"
                      placeholder="5000"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs text-slate-500 font-semibold block mb-1">Proveedor</label>
                  <input 
                    type="text" 
                    value={supplyProvider}
                    onChange={(e) => setSupplyProvider(e.target.value)}
                    className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none focus:border-[#39A900] text-sm text-slate-800"
                    placeholder="Distribuidor Colombia S.A."
                  />
                </div>

                <div className="flex gap-3 justify-end pt-4 border-t border-slate-100">
                  <button 
                    type="button" 
                    onClick={() => setSupplyModalOpen(false)}
                    className="px-4 py-2 border border-slate-200 text-slate-600 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors"
                  >
                    Cancelar
                  </button>
                  <button 
                    type="submit"
                    className="px-5 py-2 bg-[#39A900] hover:bg-[#2d8600] text-white rounded-xl text-sm font-semibold shadow-md shadow-[#39A900]/25 transition-all"
                  >
                    Guardar Insumo
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL: HISTORIAL DE MOVIMIENTOS */}
      <AnimatePresence>
        {historyModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden"
            >
              <div className="bg-slate-800 text-white p-6 flex justify-between items-center">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <History className="w-5 h-5" /> Historial de Movimientos de Insumos
                </h3>
                <button onClick={() => setHistoryModalOpen(false)} className="text-white hover:bg-white/20 p-1.5 rounded-lg transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 max-h-[450px] overflow-y-auto space-y-4">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-400 uppercase tracking-wider">
                      <th className="px-4 py-2.5">Fecha</th>
                      <th className="px-4 py-2.5">Insumo</th>
                      <th className="px-4 py-2.5">Acción</th>
                      <th className="px-4 py-2.5">Cantidad</th>
                      <th className="px-4 py-2.5">Descripción</th>
                      <th className="px-4 py-2.5">Responsable</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {historyItems.map((item, idx) => (
                      <tr key={idx} className="hover:bg-slate-50/50">
                        <td className="px-4 py-2.5 text-xs text-slate-400">{new Date(item.fecha).toLocaleString()}</td>
                        <td className="px-4 py-2.5 font-semibold">{item.insumo?.nombre}</td>
                        <td className="px-4 py-2.5">
                          <span className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                            item.accion?.nombre === 'ENTRADA' ? 'bg-emerald-50 text-emerald-700' :
                            item.accion?.nombre === 'SALIDA' ? 'bg-rose-50 text-rose-700' :
                            'bg-amber-50 text-amber-700'
                          }`}>
                            {item.accion?.nombre === 'ENTRADA' ? <ArrowDownLeft className="w-3 h-3" /> : <ArrowUpRight className="w-3 h-3" />}
                            {item.accion?.nombre}
                          </span>
                        </td>
                        <td className="px-4 py-2.5 font-bold">{item.cantidad}</td>
                        <td className="px-4 py-2.5 text-xs text-slate-500">{item.descripcion}</td>
                        <td className="px-4 py-2.5 text-xs font-semibold">{item.usuario}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL: REABASTECER INSUMO */}
      <AnimatePresence>
        {restockModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden"
            >
              <div className="bg-[#39A900] text-white p-6 flex justify-between items-center">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <RefreshCw className="w-5 h-5" /> Reabastecer Stock
                </h3>
                <button onClick={() => setRestockModalOpen(false)} className="text-white hover:bg-white/20 p-1.5 rounded-lg transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleRestockSubmit} className="p-6 space-y-4">
                <div>
                  <label className="text-xs text-slate-500 font-semibold block mb-1">Cantidad a Agregar</label>
                  <input 
                    type="number" 
                    required
                    min={1}
                    value={restockQty}
                    onChange={(e) => setRestockQty(e.target.value)}
                    className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none focus:border-[#39A900] text-sm text-slate-800 font-bold"
                    placeholder="100"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-500 font-semibold block mb-1">Motivo / Descripción</label>
                  <input 
                    type="text" 
                    required
                    value={restockReason}
                    onChange={(e) => setRestockReason(e.target.value)}
                    className="w-full px-3.5 py-2 border border-slate-200 rounded-xl outline-none focus:border-[#39A900] text-sm text-slate-800"
                    placeholder="Compra de lote de alimento..."
                  />
                </div>

                <div className="flex gap-3 justify-end pt-4 border-t border-slate-100">
                  <button 
                    type="button" 
                    onClick={() => setRestockModalOpen(false)}
                    className="px-4 py-2 border border-slate-200 text-slate-600 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-colors"
                  >
                    Cancelar
                  </button>
                  <button 
                    type="submit"
                    className="px-5 py-2 bg-[#39A900] hover:bg-[#2d8600] text-white rounded-xl text-sm font-semibold shadow-md shadow-[#39A900]/25 transition-all"
                  >
                    Confirmar Ingreso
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
