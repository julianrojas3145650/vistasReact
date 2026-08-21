import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth, mockUsers } from '../hooks/useAuth';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, Home, Bird, Egg, Package, FileBarChart2, Settings, LogOut, User, ChevronDown, CheckCircle 
} from 'lucide-react';

export default function Layout({ children }) {
  const { user, login, logout, hasPermission, isVisitor } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);

  const allNavItems = [
    { label: 'Inicio', icon: <Home className="w-5 h-5" />, route: '/dashboard', permission: 'DASHBOARD' },
    { label: 'Gestión de Gallinas', icon: <Bird className="w-5 h-5" />, route: '/flocks', permission: 'LOTES_VER' },
    { label: 'Gestión de Huevos', icon: <Egg className="w-5 h-5" />, route: '/eggs', permission: 'HUEVOS_VER' },
    { label: 'Gestión de Insumos', icon: <Package className="w-5 h-5" />, route: '/supplies', permission: 'INSUMOS_VER' },
    { label: 'Reportes', icon: <FileBarChart2 className="w-5 h-5" />, route: '/reports', permission: 'REPORTES_VER' },
    { label: 'Configuración', icon: <Settings className="w-5 h-5" />, route: '/config', permission: 'CONFIGURACION_VER' },
  ];

  const navItems = allNavItems.filter(item => {
    if (item.route === '/dashboard') return true;
    if (item.route === '/flocks') return hasPermission('LOTES_VER') || hasPermission('GALPONES_VER') || hasPermission('RAZAS_VER');
    if (item.route === '/eggs') return hasPermission('HUEVOS_VER');
    if (item.route === '/supplies') return hasPermission('INSUMOS_VER') || hasPermission('CATEGORIAS_VER');
    if (item.route === '/reports') return hasPermission('REPORTES_VER');
    if (item.route === '/config') return hasPermission('CONFIGURACION_VER') || hasPermission('USUARIOS_VER') || hasPermission('ROLES_VER');
    return false;
  });

  const handleRoleChange = (roleKey) => {
    login(roleKey);
    setUserMenuOpen(false);
    navigate('/dashboard');
  };

  const getRoleLabel = () => {
    if (!user) return 'Invitado';
    return user.roles.join(', ');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      {/* Header Superior */}
      <header className="sticky top-0 z-40 flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-sm">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="p-2 text-slate-500 rounded-lg hover:bg-slate-100 transition-colors focus:outline-none"
          >
            {sidebarCollapsed ? <Menu className="w-5 h-5" /> : <X className="w-5 h-5" />}
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#39A900] flex items-center justify-center text-white font-bold shadow-md shadow-[#39A900]/20">
              SV
            </div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight">SenaVícola</h1>
          </div>
        </div>

        {/* User Actions */}
        <div className="relative">
          <button 
            onClick={() => setUserMenuOpen(!userMenuOpen)}
            className="flex items-center gap-3 px-3 py-1.5 rounded-xl border border-slate-200 bg-white shadow-sm hover:border-[#39A900]/30 hover:shadow transition-all focus:outline-none"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#39A900] to-[#54e005] flex items-center justify-center text-white font-semibold">
              {user?.nombre?.slice(0, 2).toUpperCase() || 'US'}
            </div>
            <div className="hidden md:block text-left">
              <div className="text-sm font-semibold text-slate-800">{user?.nombre || 'Usuario'}</div>
              <div className="text-[11px] text-slate-500 font-medium">{getRoleLabel()}</div>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </button>

          <AnimatePresence>
            {userMenuOpen && (
              <>
                {/* Backdrop overlay for closing */}
                <div className="fixed inset-0 z-30" onClick={() => setUserMenuOpen(false)}></div>
                
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-slate-100 py-2 z-40"
                >
                  <div className="px-4 py-2 border-b border-slate-100">
                    <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Cambiar de Rol (Prototipo)</p>
                    <div className="flex flex-col gap-1 mt-1.5">
                      <button 
                        onClick={() => handleRoleChange('admin')}
                        className={`flex items-center justify-between text-left text-xs px-2.5 py-1.5 rounded-lg transition-colors ${user?.roles.includes('Administrador') ? 'bg-[#39A900]/10 text-[#39A900] font-semibold' : 'text-slate-600 hover:bg-slate-50'}`}
                      >
                        Administrador {user?.roles.includes('Administrador') && <CheckCircle className="w-3.5 h-3.5" />}
                      </button>
                      <button 
                        onClick={() => handleRoleChange('operator')}
                        className={`flex items-center justify-between text-left text-xs px-2.5 py-1.5 rounded-lg transition-colors ${user?.roles.includes('Operario') ? 'bg-[#39A900]/10 text-[#39A900] font-semibold' : 'text-slate-600 hover:bg-slate-50'}`}
                      >
                        Operario {user?.roles.includes('Operario') && <CheckCircle className="w-3.5 h-3.5" />}
                      </button>
                      <button 
                        onClick={() => handleRoleChange('guest')}
                        className={`flex items-center justify-between text-left text-xs px-2.5 py-1.5 rounded-lg transition-colors ${user?.roles.includes('Visitante') ? 'bg-[#39A900]/10 text-[#39A900] font-semibold' : 'text-slate-600 hover:bg-slate-50'}`}
                      >
                        Visitante {user?.roles.includes('Visitante') && <CheckCircle className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>

                  <div className="p-1">
                    <button 
                      onClick={() => { setUserMenuOpen(false); setProfileModalOpen(true); }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-slate-700 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <User className="w-4 h-4 text-slate-400" /> Mi Perfil
                    </button>
                    <div className="h-px bg-slate-100 my-1"></div>
                    <button 
                      onClick={() => { setUserMenuOpen(false); setLogoutModalOpen(true); }}
                      className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-red-600 rounded-lg hover:bg-red-50 transition-colors"
                    >
                      <LogOut className="w-4 h-4" /> Cerrar Sesión
                    </button>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <aside className={`bg-white border-r border-slate-100 flex flex-col justify-between py-6 transition-all duration-300 ${sidebarCollapsed ? 'w-20' : 'w-64'}`}>
          <nav className="px-3 flex-1 flex flex-col gap-1.5">
            {navItems.map((item) => {
              const active = location.pathname === item.route || (item.route !== '/dashboard' && location.pathname.startsWith(item.route));
              return (
                <Link
                  key={item.route}
                  to={item.route}
                  className={`flex items-center gap-3.5 px-3.5 py-3 rounded-xl transition-all ${
                    active 
                      ? 'bg-[#39A900] text-white font-semibold shadow-md shadow-[#39A900]/25' 
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <div className="flex-shrink-0">{item.icon}</div>
                  {!sidebarCollapsed && <span className="text-sm tracking-wide">{item.label}</span>}
                </Link>
              );
            })}
          </nav>
          
          <div className="px-3 border-t border-slate-100 pt-4">
            <button 
              onClick={() => setLogoutModalOpen(true)}
              className="w-full flex items-center gap-3.5 px-3.5 py-3 text-slate-500 rounded-xl hover:bg-red-50 hover:text-red-600 transition-colors"
            >
              <LogOut className="w-5 h-5 flex-shrink-0" />
              {!sidebarCollapsed && <span className="text-sm tracking-wide">Cerrar Sesión</span>}
            </button>
          </div>
        </aside>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 bg-slate-50/50">
          <div className="max-w-7xl mx-auto page-enter">
            {children}
          </div>
        </main>
      </div>

      {/* Profile Modal */}
      <AnimatePresence>
        {profileModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden"
            >
              <div className="bg-[#39A900] text-white p-6 flex justify-between items-center">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <User className="w-5 h-5" /> Mi Perfil
                </h3>
                <button 
                  onClick={() => setProfileModalOpen(false)}
                  className="p-1.5 bg-white/20 hover:bg-white/30 rounded-lg text-white transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-[#39A900] to-[#54e005] text-white text-3xl font-bold flex items-center justify-center mx-auto mb-4 shadow-lg shadow-[#39A900]/25">
                  {user?.nombre?.slice(0, 2).toUpperCase() || 'US'}
                </div>
                <h4 className="text-xl font-bold text-slate-800">{user?.nombre || 'Usuario'}</h4>
                <span className="inline-block px-3 py-1 bg-[#39A900]/10 text-[#39A900] text-xs font-semibold rounded-full mt-1">
                  {getRoleLabel()}
                </span>

                <div className="mt-6 text-left bg-slate-50 border border-slate-100 rounded-xl p-4 flex flex-col gap-3">
                  <div>
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">Documento</span>
                    <span className="text-sm font-semibold text-slate-700">{user?.numero_documento || '—'}</span>
                  </div>
                  <div className="h-px bg-slate-200/60"></div>
                  <div>
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">Rol del Sistema</span>
                    <span className="text-sm font-semibold text-slate-700">{getRoleLabel()}</span>
                  </div>
                </div>

                <button 
                  onClick={() => setProfileModalOpen(false)}
                  className="w-full mt-6 bg-[#39A900] hover:bg-[#2d8600] text-white py-2.5 rounded-xl font-semibold transition-all"
                >
                  Cerrar
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Logout Confirmation Modal */}
      <AnimatePresence>
        {logoutModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl w-full max-w-sm shadow-2xl overflow-hidden p-6 text-center"
            >
              <div className="w-14 h-14 bg-red-50 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <LogOut className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-slate-800">¿Cerrar Sesión?</h3>
              <p className="text-sm text-slate-500 mt-2">
                ¿Estás seguro de que deseas salir del sistema SenaVícola?
              </p>

              <div className="flex gap-3 mt-6">
                <button 
                  onClick={() => setLogoutModalOpen(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold transition-colors"
                >
                  Cancelar
                </button>
                <button 
                  onClick={() => {
                    setLogoutModalOpen(false);
                    logout();
                    navigate('/auth/login');
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold transition-colors"
                >
                  Salir
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
