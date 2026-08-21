import React, { useState } from 'react';
import { useConfig } from '../../hooks/useConfig';
import { useAuth } from '../../hooks/useAuth';
import { ArrowLeft, ShieldAlert, Key, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PermissionsConfig() {
  const { roles, permissions } = useConfig();
  const { canWrite } = useAuth();
  const [selectedRole, setSelectedRole] = useState(roles[0]?.id_rol || 'rol1');

  // Simulated mapping of permissions by role
  const [rolePermissions, setRolePermissions] = useState({
    rol1: permissions.map(p => p.nombre), // Admin has all
    rol2: ['LOTES_VER', 'HUEVOS_VER', 'HUEVOS_CLASIFICAR', 'INSUMOS_VER', 'INSUMOS_CREAR'], // Operator
    rol3: ['LOTES_VER', 'HUEVOS_VER', 'INSUMOS_VER'] // Visitor
  });

  const handleTogglePermission = (permName) => {
    if (!canWrite()) return alert('Visitantes no pueden modificar datos.');
    
    setRolePermissions(prev => {
      const current = prev[selectedRole] || [];
      const updated = current.includes(permName)
        ? current.filter(p => p !== permName)
        : [...current, permName];
      
      return {
        ...prev,
        [selectedRole]: updated
      };
    });
  };

  const currentRole = roles.find(r => r.id_rol === selectedRole);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
        <Link to="/config" className="p-2 hover:bg-slate-50 border border-slate-100 rounded-lg text-slate-500 hover:text-slate-800">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h2 className="text-xl font-bold text-slate-800">Permisos del Sistema</h2>
          <p className="text-slate-500 text-xs mt-0.5">Asigna y restringe permisos de operación a los diferentes roles</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left list of roles */}
        <div className="lg:col-span-1 bg-white border border-slate-100 rounded-2xl shadow-sm p-6 space-y-4">
          <h3 className="text-sm font-bold text-slate-800">Seleccionar Rol</h3>
          <div className="flex flex-col gap-2">
            {roles.map(r => (
              <button 
                key={r.id_rol}
                onClick={() => setSelectedRole(r.id_rol)}
                className={`w-full flex items-center justify-between p-3.5 rounded-xl border text-left transition-all ${
                  selectedRole === r.id_rol 
                    ? 'border-[#39A900] bg-[#39A900]/5 text-[#39A900] font-bold' 
                    : 'border-slate-100 hover:bg-slate-50 text-slate-600'
                }`}
              >
                <span className="text-xs">{r.nombre}</span>
                <ShieldAlert className="w-4 h-4" />
              </button>
            ))}
          </div>
        </div>

        {/* Right list of checkboxes */}
        <div className="lg:col-span-2 bg-white border border-slate-100 rounded-2xl shadow-sm p-6 space-y-6">
          <div>
            <h3 className="text-base font-bold text-slate-800">
              Permisos para: <span className="text-[#39A900]">{currentRole?.nombre}</span>
            </h3>
            <p className="text-xs text-slate-400 mt-1">{currentRole?.descripcion}</p>
          </div>

          <div className="divide-y divide-slate-100">
            {permissions.map(p => {
              const active = (rolePermissions[selectedRole] || []).includes(p.nombre);
              return (
                <div 
                  key={p.id_permiso} 
                  onClick={() => handleTogglePermission(p.nombre)}
                  className="flex items-center justify-between py-4 cursor-pointer hover:bg-slate-50/50 px-2 rounded-xl transition-all"
                >
                  <div className="space-y-1">
                    <span className="text-xs font-mono font-bold text-slate-700">{p.nombre}</span>
                    <span className="text-xs text-slate-400 block">{p.descripcion}</span>
                  </div>
                  <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                    active 
                      ? 'bg-[#39A900] border-[#39A900] text-white' 
                      : 'border-slate-200'
                  }`}>
                    {active && <Check className="w-3.5 h-3.5" />}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
