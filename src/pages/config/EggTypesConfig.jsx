import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { ArrowLeft, Egg, Scale } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function EggTypesConfig() {
  const { canWrite } = useAuth();
  const [types, setTypes] = useState([
    { id: '1', tipo: 'Jumbo', pesoMin: 73.0, desc: 'Huevos extra grandes de calidad de exportación.' },
    { id: '2', tipo: 'AAA', pesoMin: 63.0, desc: 'Huevo grande superior comercial.' },
    { id: '3', tipo: 'AA', pesoMin: 53.0, desc: 'Huevo mediano estándar.' },
    { id: '4', tipo: 'A', pesoMin: 43.0, desc: 'Huevo pequeño de primer ciclo.' },
    { id: '5', tipo: 'B', pesoMin: 33.0, desc: 'Huevo muy pequeño de inicio de postura.' },
    { id: '6', tipo: 'C', pesoMin: 0.0, desc: 'Huevo descarte por peso inferior.' }
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm justify-between">
        <div className="flex items-center gap-3">
          <Link to="/config" className="p-2 hover:bg-slate-50 border border-slate-100 rounded-lg text-slate-500 hover:text-slate-800">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h2 className="text-xl font-bold text-slate-800">Tipos de Huevo</h2>
            <p className="text-slate-500 text-xs mt-0.5">Parámetros de clasificación y pesaje para huevos avícolas</p>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50/70 border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
              <th className="px-6 py-4">Clasificación</th>
              <th className="px-6 py-4">Peso Mínimo Requerido</th>
              <th className="px-6 py-4">Descripción comercial</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {types.map((t) => (
              <tr key={t.id} className="hover:bg-slate-50/50">
                <td className="px-6 py-4 font-bold text-slate-800 flex items-center gap-2">
                  <Egg className="w-4 h-4 text-amber-500" />
                  {t.tipo}
                </td>
                <td className="px-6 py-4 text-slate-900 font-semibold flex items-center gap-1.5">
                  <Scale className="w-4 h-4 text-slate-400" />
                  {t.pesoMin > 0 ? `≥ ${t.pesoMin} g` : 'Sin límite mínimo'}
                </td>
                <td className="px-6 py-4 text-slate-500">{t.desc}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
