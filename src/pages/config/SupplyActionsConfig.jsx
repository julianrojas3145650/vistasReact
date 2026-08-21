import React, { useState } from 'react';
import { ArrowLeft, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function SupplyActionsConfig() {
  const [actions] = useState([
    { id: '1', nombre: 'ENTRADA', desc: 'Registro de compra, reabastecimiento o ingreso inicial de stock.' },
    { id: '2', nombre: 'SALIDA', desc: 'Consumo diario en galpones, pérdidas por vencimiento o descartes.' },
    { id: '3', nombre: 'AJUSTE', desc: 'Corrección manual de inventario física tras auditoría de stock.' }
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm justify-between">
        <div className="flex items-center gap-3">
          <Link to="/config" className="p-2 hover:bg-slate-50 border border-slate-100 rounded-lg text-slate-500 hover:text-slate-800">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h2 className="text-xl font-bold text-slate-800">Acciones de Insumos</h2>
            <p className="text-slate-500 text-xs mt-0.5">Parámetros fijos de auditoría y movimientos de inventario</p>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50/70 border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
              <th className="px-6 py-4">Acción de Movimiento</th>
              <th className="px-6 py-4">Regla de Auditoría / Comportamiento</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {actions.map((act) => (
              <tr key={act.id} className="hover:bg-slate-50/50">
                <td className="px-6 py-4 font-bold text-slate-800 flex items-center gap-2">
                  <Play className="w-4 h-4 text-[#39A900]" />
                  {act.nombre}
                </td>
                <td className="px-6 py-4 text-slate-500">{act.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
