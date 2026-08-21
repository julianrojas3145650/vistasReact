import React, { useState } from 'react';
import { useConfig } from '../../hooks/useConfig';
import { useAuth } from '../../hooks/useAuth';
import { ArrowLeft, Database, Plus, RefreshCw, Download, Trash2, Calendar, FileJson } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function BackupConfig() {
  const { backups, createBackup, restoreBackup } = useConfig();
  const { canWrite } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleCreate = () => {
    if (!canWrite()) return alert('Visitantes no pueden realizar copias de seguridad.');
    setLoading(true);
    setTimeout(() => {
      createBackup();
      setLoading(false);
      alert('Copia de seguridad del sistema avícola generada con éxito.');
    }, 1200);
  };

  const handleRestore = (backupName) => {
    if (!canWrite()) return alert('Visitantes no pueden restaurar copias.');
    if (confirm(`¿Está seguro de restaurar el sistema al estado del backup: ${backupName}? Se sobrescribirán los datos actuales.`)) {
      setLoading(true);
      setTimeout(() => {
        restoreBackup(backupName);
        setLoading(false);
        alert('Base de datos restaurada correctamente.');
      }, 1500);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm justify-between">
        <div className="flex items-center gap-3">
          <Link to="/config" className="p-2 hover:bg-slate-50 border border-slate-100 rounded-lg text-slate-500 hover:text-slate-800">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h2 className="text-xl font-bold text-slate-800">Copia de Seguridad y Restauración</h2>
            <p className="text-slate-500 text-xs mt-0.5">Resguarda y restaura toda la información (Lotes, Huevos, Insumos y Configuración)</p>
          </div>
        </div>

        {canWrite() && (
          <button 
            onClick={handleCreate}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 bg-[#39A900] hover:bg-[#2d8600] disabled:opacity-50 text-white rounded-xl shadow-md font-semibold text-xs transition-all"
          >
            <Plus className="w-4 h-4" /> Crear Respaldo
          </button>
        )}
      </div>

      {/* Main Container */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6 space-y-6">
        <div className="flex items-start gap-4 p-4 bg-blue-50/50 border border-blue-100 rounded-xl">
          <Database className="w-6 h-6 text-blue-600 mt-0.5" />
          <div className="space-y-1">
            <h4 className="text-xs font-bold text-blue-900">Estado de Respaldo Local</h4>
            <p className="text-xs text-blue-700 leading-normal">
              Este sistema simula la creación de volcados de base de datos SQL/JSON. Al crear un respaldo, se guarda una instantánea de su almacenamiento local (localStorage). Puede restaurarla en cualquier momento para reiniciar el estado de demostración.
            </p>
          </div>
        </div>

        {loading ? (
          <div className="py-20 text-center space-y-3">
            <RefreshCw className="w-8 h-8 text-[#39A900] animate-spin mx-auto" />
            <p className="text-xs text-slate-500 font-semibold">Procesando base de datos...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  <th className="px-4 py-3">Fecha y Hora</th>
                  <th className="px-4 py-3">Archivo de Respaldo</th>
                  <th className="px-4 py-3">Tamaño Estimado</th>
                  <th className="px-4 py-3 text-center">Restaurar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {backups.map((b, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50">
                    <td className="px-4 py-3 text-slate-500 flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      {new Date(b.date).toLocaleString()}
                    </td>
                    <td className="px-4 py-3 font-semibold text-slate-800 flex items-center gap-1.5">
                      <FileJson className="w-4 h-4 text-[#39A900]" />
                      {b.name}
                    </td>
                    <td className="px-4 py-3 text-slate-500 text-xs font-mono">{b.size}</td>
                    <td className="px-4 py-3 text-center">
                      {canWrite() ? (
                        <button 
                          onClick={() => handleRestore(b.name)}
                          className="px-3 py-1.5 text-xs bg-amber-50 hover:bg-amber-100 text-amber-700 rounded-lg font-bold transition-all border border-amber-200"
                        >
                          Restaurar
                        </button>
                      ) : (
                        <span className="text-slate-400 text-xs">—</span>
                      )}
                    </td>
                  </tr>
                ))}
                {backups.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-slate-400">
                      No se han creado copias de seguridad de demostración.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
