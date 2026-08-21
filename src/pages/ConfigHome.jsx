import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Settings, Users, ShieldAlert, Key, Dna, Warehouse, Egg, Ruler, Tags, Database, ChevronRight 
} from 'lucide-react';

export default function ConfigHome() {
  const accessCards = [
    { title: 'Usuarios', desc: 'Administra los usuarios y estados del sistema', icon: <Users className="w-6 h-6" />, route: '/config/users', color: 'from-blue-500 to-indigo-600', shadow: 'shadow-indigo-500/10' },
    { title: 'Roles', desc: 'Gestiona los roles y perfiles disponibles', icon: <ShieldAlert className="w-6 h-6" />, route: '/config/roles', color: 'from-purple-500 to-pink-600', shadow: 'shadow-pink-500/10' },
    { title: 'Permisos', desc: 'Asigna permisos y reglas RBAC a roles', icon: <Key className="w-6 h-6" />, route: '/config/permissions', color: 'from-amber-500 to-orange-600', shadow: 'shadow-orange-500/10' },
  ];

  const paramCards = [
    { title: 'Razas', desc: 'Tipos de razas de gallinas ponedoras', icon: <Dna className="w-6 h-6" />, route: '/config/breeds', color: 'from-emerald-500 to-green-600', shadow: 'shadow-green-500/10' },
    { title: 'Galpones', desc: 'Configuración física de galpones de crianza', icon: <Warehouse className="w-6 h-6" />, route: '/config/barns', color: 'from-cyan-500 to-teal-600', shadow: 'shadow-teal-500/10' },
    { title: 'Tipos de Huevo', desc: 'Pesajes y categorías de clasificación', icon: <Egg className="w-6 h-6" />, route: '/config/egg-types', color: 'from-yellow-500 to-amber-600', shadow: 'shadow-amber-500/10' },
    { title: 'Unidades de Medida', desc: 'Unidades para control de insumos', icon: <Ruler className="w-6 h-6" />, route: '/config/measurement-units', color: 'from-rose-500 to-pink-600', shadow: 'shadow-pink-500/10' },
    { title: 'Categorías de Insumos', desc: 'Clasificación de stock de insumos', icon: <Tags className="w-6 h-6" />, route: '/config/supply-categories', color: 'from-sky-500 to-blue-600', shadow: 'shadow-blue-500/10' },
    { title: 'Acciones de Insumos', desc: 'Acciones de auditoría y movimientos', icon: <Settings className="w-6 h-6" />, route: '/config/supply-actions', color: 'from-slate-600 to-slate-800', shadow: 'shadow-slate-500/10' },
  ];

  const maintenanceCards = [
    { title: 'Backup y Restauración', desc: 'Crear y restaurar copias de seguridad de la base de datos', icon: <Database className="w-6 h-6" />, route: '/config/backup', color: 'from-indigo-600 to-violet-800', shadow: 'shadow-violet-500/10' },
  ];

  return (
    <div className="space-y-8">
      {/* Module Header */}
      <div className="flex bg-white p-6 rounded-2xl border border-slate-100 shadow-sm items-center gap-4">
        <div className="w-12 h-12 bg-slate-800/10 text-slate-800 rounded-xl flex items-center justify-center font-bold text-xl">
          <Settings className="w-6 h-6" />
        </div>
        <div>
          <h2 className="text-2xl font-black text-slate-800">Configuración del Sistema</h2>
          <p className="text-slate-500 text-sm mt-0.5">Administra privilegios de usuario, catálogos del sistema avícola y mantenimiento de base de datos</p>
        </div>
      </div>

      {/* Access Management */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-[#39A900]" /> Gestión de Acceso
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {accessCards.map((card, idx) => (
            <Link 
              key={idx} 
              to={card.route}
              className="bg-white p-6 border border-slate-100 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col justify-between group"
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${card.color} text-white flex items-center justify-center shadow-lg ${card.shadow}`}>
                  {card.icon}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800 group-hover:text-[#39A900] transition-colors">{card.title}</h4>
                  <p className="text-xs text-slate-400 mt-1 leading-normal">{card.desc}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#39A900] mt-4 justify-end">
                Gestionar <ChevronRight className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* System Parameters */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
          <Settings className="w-5 h-5 text-[#39A900]" /> Parámetros del Sistema
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {paramCards.map((card, idx) => (
            <Link 
              key={idx} 
              to={card.route}
              className="bg-white p-6 border border-slate-100 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col justify-between group"
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${card.color} text-white flex items-center justify-center shadow-lg ${card.shadow}`}>
                  {card.icon}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800 group-hover:text-[#39A900] transition-colors">{card.title}</h4>
                  <p className="text-xs text-slate-400 mt-1 leading-normal">{card.desc}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#39A900] mt-4 justify-end">
                Gestionar <ChevronRight className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Maintenance */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-slate-800 flex items-center gap-2">
          <Database className="w-5 h-5 text-[#39A900]" /> Mantenimiento
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {maintenanceCards.map((card, idx) => (
            <Link 
              key={idx} 
              to={card.route}
              className="bg-white p-6 border border-slate-100 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col justify-between group"
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${card.color} text-white flex items-center justify-center shadow-lg ${card.shadow}`}>
                  {card.icon}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800 group-hover:text-[#39A900] transition-colors">{card.title}</h4>
                  <p className="text-xs text-slate-400 mt-1 leading-normal">{card.desc}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#39A900] mt-4 justify-end">
                Gestionar <ChevronRight className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
